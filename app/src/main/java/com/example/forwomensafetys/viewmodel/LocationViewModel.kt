package com.example.forwomensafetys.viewmodel

import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.forwomensafetys.api.LocationResponse
import com.example.forwomensafetys.repository.LocationRepository
import kotlinx.coroutines.launch

class LocationViewModel : ViewModel() {
    private val repository = LocationRepository()
    private val _location = MutableLiveData<LocationResponse>()
    val location: LiveData<LocationResponse> = _location
    
    private val _error = MutableLiveData<String>()
    val error: LiveData<String> = _error

    fun fetchLocation(latitude: Double, longitude: Double) {
        viewModelScope.launch {
            repository.getCurrentLocation(latitude, longitude)
                .onSuccess { _location.value = it }
                .onFailure { _error.value = it.message }
        }
    }
} 