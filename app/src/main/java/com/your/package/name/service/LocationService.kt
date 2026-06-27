package com.your.package.name.service

import android.app.Service
import android.content.Intent
import android.os.IBinder
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData

class LocationService : Service() {
    private val _location = MutableLiveData<LocationResponse>()
    val location: LiveData<LocationResponse> = _location

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        // Initialize location updates
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        // Handle location updates
        return START_STICKY
    }
} 