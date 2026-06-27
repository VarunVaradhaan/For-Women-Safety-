package com.example.forwomensafetys.api



import retrofit2.Response

import retrofit2.http.GET

import retrofit2.http.Query



interface LocationService {

    @GET("v1/reverse.php")

    suspend fun getLocation(

        @Query("key") apiKey: String = "pk.93e918a99b4409f8ba4942112fb0bf90",

        @Query("lat") latitude: Double,

        @Query("lon") longitude: Double,

        @Query("format") format: String = "json"

    ): Response<LocationResponse>

}



data class LocationResponse(

    val ip: String = "",

    val latitude: String = "",

    val longitude: String = "",

    val city: String = "",

    val state_prov: String = "",

    val country_name: String = "",

    val isp: String = "",

    val organization: String = "",

    val message: String = ""

) {

    fun getLatitudeAsDouble(): Double = latitude.toDoubleOrNull() ?: 0.0

    fun getLongitudeAsDouble(): Double = longitude.toDoubleOrNull() ?: 0.0

} 
