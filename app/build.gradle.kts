plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.glich.cubaconfiesa"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.glich.cubaconfiesa"
        minSdk = 23
        targetSdk = 35
        versionCode = 10
        versionName = "1.6.0"
    }

    // Keep Java and Kotlin bytecode targets aligned for the Android build.
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}
