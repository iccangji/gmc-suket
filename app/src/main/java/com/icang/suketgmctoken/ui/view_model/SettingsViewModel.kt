package com.icang.suketgmctoken.ui.view_model

import android.util.Log
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.icang.suketgmctoken.data.entity.ProfileResponse
import com.icang.suketgmctoken.data.entity.UpdateProfileResponse
import com.icang.suketgmctoken.data.repository.DataRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import java.io.File

sealed interface SettingsUiState<out T> {
    data object Idle : SettingsUiState<Nothing>
    data object Loading : SettingsUiState<Nothing>
    data class Success<T>(val data: T) : SettingsUiState<T>
    data class Error(val message: String) : SettingsUiState<Nothing>
}

class SettingsViewModel(
    private val repository: DataRepository
) : ViewModel() {
    private val _profileDataState = MutableStateFlow<SettingsUiState<ProfileResponse>>(SettingsUiState.Idle)
    val profileDataState: StateFlow<SettingsUiState<ProfileResponse>> = _profileDataState
    private val _updateState = MutableStateFlow<SettingsUiState<UpdateProfileResponse>>(SettingsUiState.Idle)
    val updateState: StateFlow<SettingsUiState<UpdateProfileResponse>> = _updateState
    private val _passwordState = MutableStateFlow<SettingsUiState<String>>(SettingsUiState.Idle)
    val passwordState: StateFlow<SettingsUiState<String>> = _passwordState

    init {
        getProfile()
    }

    fun getProfile() = viewModelScope.launch {
        _profileDataState.value = SettingsUiState.Loading
        try {
            val userProfile = repository.getProfile()
            _profileDataState.value = SettingsUiState.Success(
                ProfileResponse(
                    name = userProfile.name,
                    phone = userProfile.phone,
                    photo = repository.storageUrl + userProfile.photo,
                )
            )
        } catch (e: Exception) {
            _profileDataState.value = SettingsUiState.Error("Gagal mengakses profil")
        }
    }

    fun updateProfile(name: String, phone: String, file: File?) =
        viewModelScope.launch {
            _updateState.value = SettingsUiState.Loading
            try {
                val result = repository.updateProfile(name, phone, file)
                if(result.success){
                    _updateState.value = SettingsUiState.Success(result)
                    getProfile()
                }else{
                    _updateState.value = SettingsUiState.Error("Gagal mengakses profil")
                }
            } catch (e: Exception) {
                Log.e("SettingsViewModel", "Error updating profile", e)
                _updateState.value = SettingsUiState.Error("Gagal memperbarui profil")
            }
        }

    fun changePassword(curr: String, newPass: String) = viewModelScope.launch {
        _passwordState.value = SettingsUiState.Loading
        try {
            val result = repository.changePassword(curr, newPass)
            _passwordState.value = SettingsUiState.Success("Password berhasil diubah")
        } catch (e: Exception) {
            _passwordState.value = SettingsUiState.Error("Gagal merubah password")
        }
    }

    fun resetUpdateState() {
        _updateState.value = SettingsUiState.Idle
    }

    fun resetPasswordState() {
        _passwordState.value = SettingsUiState.Idle
    }
}
