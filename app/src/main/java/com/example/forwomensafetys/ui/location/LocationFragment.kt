package com.example.forwomensafetys.ui.location

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import com.example.forwomensafetys.databinding.FragmentLocationBinding
import com.example.forwomensafetys.viewmodel.LocationViewModel

class LocationFragment : Fragment() {
    private var _binding: FragmentLocationBinding? = null
    private val binding get() = _binding!!
    private val viewModel: LocationViewModel by viewModels()

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentLocationBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        
        viewModel.location.observe(viewLifecycleOwner) { location ->
            binding.textLocation.text = """
                City: ${location.city}
                State: ${location.state_prov}
                Country: ${location.country_name}
                Latitude: ${location.latitude}
                Longitude: ${location.longitude}
            """.trimIndent()
        }

        viewModel.error.observe(viewLifecycleOwner) { error ->
            Toast.makeText(context, error, Toast.LENGTH_LONG).show()
        }

        viewModel.fetchLocation()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
} 


