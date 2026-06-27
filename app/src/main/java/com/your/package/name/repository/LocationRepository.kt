package com.your.package.name.repository

import androidx.lifecycle.LiveData
import com.your.package.name.model.LocationResponse

class LocationRepository {
    private val locationService: LocationService by lazy {
        // Initialize location service
    }

    fun getLocation(): LiveData<LocationResponse> = locationService.location
} 