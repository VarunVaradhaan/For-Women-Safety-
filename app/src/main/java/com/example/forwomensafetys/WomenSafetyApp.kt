package com.example.forwomensafetys

import android.app.Application
import android.widget.Toast

class WomenSafetyApp : Application() {
    
    companion object {
        lateinit var instance: WomenSafetyApp
            private set
    }

    override fun onCreate() {
        super.onCreate()
        instance = this
        
        // Initialize crash reporting or other services here
        initializeApp()
    }

    private fun initializeApp() {
        try {
            // Initialize your app-wide configurations here
            // For example: Firebase, SharedPreferences, etc.
        } catch (e: Exception) {
            e.printStackTrace()
            Toast.makeText(this, "Error initializing app", Toast.LENGTH_SHORT).show()
        }
    }
} 