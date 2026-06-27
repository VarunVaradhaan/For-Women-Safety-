data class LocationResponse(
    val place_id: String,
    val licence: String,
    val osm_type: String,
    val osm_id: String,
    val lat: String,
    val lon: String,
    val display_name: String,
    val address: Address,
    val boundingbox: List<String>
)

data class Address(
    val house_number: String?,
    val road: String?,
    val suburb: String?,
    val city: String?,
    val state: String?,
    val postcode: String?,
    val country: String?,
    val country_code: String?
) 