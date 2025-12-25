package com.icang.suketgmctoken.ui.view_model

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.icang.suketgmctoken.data.repository.DataRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch


sealed class AuthUiState {
    object Idle : AuthUiState()
    object Loading : AuthUiState()
    data class Success(val message: String) : AuthUiState()
    data class Error(val error: String?) : AuthUiState()
}

class AuthViewModel(
    private val repository: DataRepository
) : ViewModel() {

    private val _authState = MutableStateFlow<AuthUiState>(AuthUiState.Idle)
    val authState: StateFlow<AuthUiState> = _authState

    val isLoggedIn: StateFlow<Boolean> = repository.tokenFlow
        .map { token ->
            !token.isNullOrEmpty()
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5000L),
            initialValue = false
        )

    fun login(username: String, password: String) = viewModelScope.launch {
        if(username.isNotEmpty() && password.isNotEmpty()) {
            _authState.value = AuthUiState.Loading
            try {
                val result = repository.login(username, password)
                if(result.success && result.token != null){
                    repository.saveToken(result.token)
                    _authState.value = AuthUiState.Success("Login berhasil")
                } else {
                    _authState.value = AuthUiState.Error("Login gagal")
                }
            } catch (e: Exception) {
                _authState.value = AuthUiState.Error("Login gagal")
            }
        } else {
            _authState.value = AuthUiState.Error("Username dan password tidak boleh kosong")
        }
    }

    fun logout() = viewModelScope.launch {
        repository.logout()
        _authState.value = AuthUiState.Idle
    }
    fun resetAuthState() {
        _authState.value = AuthUiState.Idle
    }
}
