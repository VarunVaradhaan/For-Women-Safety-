package com.example.forwomensafetys.ui.volunteers

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.example.forwomensafetys.databinding.FragmentVolunteersBinding

class VolunteersFragment : Fragment() {
    private var _binding: FragmentVolunteersBinding? = null
    private val binding get() = _binding!!

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentVolunteersBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        // Add any initialization code here
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
} 