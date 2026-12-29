import { createClient } from "https://esm.sh/@supabase/supabase-js@2.121.0";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "Método no permitido." }, 405);

  const authorization = req.headers.get("Authorization") || "";
  const token = authorization.replace(/^Bearer\\s+/i, "");
  if (!token || token === authorization) return reply({ error: "Inicia sesión." }, 401);

  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY");
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anon || !service) return reply({ error: "Servidor no configurado." }, 500);

  const authClient = createClient(url, anon, {
    global: { headers: { Authorization: "Bearer " + token } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: authData, error: authError } = await authClient.auth.getUser(token);
  if (authError || !authData.user) return reply({ error: "Sesión no válida." }, 401);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return reply({ error: "Solicitud inválida." }, 400);
  }

  const db = createClient(url, service, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: isAdmin, error: adminError } = await db.rpc("is_admin_user", {
    p_user_id: authData.user.id,
  });
  if (adminError || isAdmin !== true) return reply({ error: "Acceso reservado al administrador." }, 403);

  const action = typeof body.action === "string" ? body.action : "list";
  if (action === "list") {
    const { data, error } = await db
      .from("reports")
      .select("id,reason,details,status,created_at,message_id,messages(body,recipient_id,created_at)")
      .eq("status", "open")
      .order("created_at", { ascending: true })
      .limit(100);
    if (error) return reply({ error: "No se pudieron cargar los reportes." }, 500);
    return reply({ ok: true, reports: data || [] });
  }

  const reportId = typeof body.report_id === "string" ? body.report_id : "";
  if (!/^[0-9a-f-]{36}$/i.test(reportId)) return reply({ error: "Reporte inválido." }, 400);

  const { data: report, error: reportError } = await db
    .from("reports")
    .select("id,message_id,status")
    .eq("id", reportId)
    .maybeSingle();
  if (reportError || !report || report.status !== "open") {
    return reply({ error: "El reporte no existe o ya fue procesado." }, 404);
  }

  if (action === "close") {
    const { error } = await db.from("reports").update({ status: "closed" }).eq("id", reportId);
    if (error) return reply({ error: "No se pudo cerrar el reporte." }, 500);
    return reply({ ok: true });
  }

  if (action === "delete_message") {
    if (!report.message_id) return reply({ error: "El reporte no está asociado a un mensaje." }, 409);
    const { error: messageError } = await db
      .from("messages")
      .update({ status: "deleted" })
      .eq("id", report.message_id);
    if (messageError) return reply({ error: "No se pudo retirar el mensaje." }, 500);
    const { error: closeError } = await db
      .from("reports")
      .update({ status: "closed" })
      .eq("id", reportId);
    if (closeError) return reply({ error: "Mensaje retirado, pero no se pudo cerrar el reporte." }, 500);
    return reply({ ok: true });
  }

  return reply({ error: "Acción desconocida." }, 400);
});
