package com.your.package.name.model

data class LocationResponse(
    val latitude: Double,
    val longitude: Double,
    val address: String? = null
) 