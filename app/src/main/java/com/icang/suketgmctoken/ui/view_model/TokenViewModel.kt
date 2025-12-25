package com.icang.suketgmctoken.ui.view_model

import android.util.Log
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.icang.suketgmctoken.data.entity.TokenResponse
import com.icang.suketgmctoken.data.repository.DataRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import retrofit2.HttpException

sealed class TokenUiState {
    object Idle : TokenUiState()
    object Loading : TokenUiState()
    data class Success(val token: TokenResponse) : TokenUiState()
    data class Error(val error: String) : TokenUiState()
}

class TokenViewModel(
    private val repository: DataRepository
) : ViewModel() {

    private val _tokenState = MutableStateFlow<TokenUiState>(TokenUiState.Idle)
    val tokenState: StateFlow<TokenUiState> = _tokenState

    init {
        _tokenState.value = TokenUiState.Idle
        getToken()
    }
    fun generateToken() = viewModelScope.launch {
        _tokenState.value = TokenUiState.Loading
        try {
            val result = repository.generateToken()
            if(result.success){
                _tokenState.value = TokenUiState.Success(result)
            }else{
                _tokenState.value = TokenUiState.Error("Gagal membuat token")
            }
        } catch (e: Exception) {
            if (e is HttpException && (e.code() == 401 || e.code() == 403)) {
                _tokenState.value = TokenUiState.Error("SESSION_EXPIRED")
            } else {
                _tokenState.value = TokenUiState.Error("Gagal Membuat Token")
            }
        }
    }

    fun getToken() = viewModelScope.launch {
        _tokenState.value = TokenUiState.Loading
        try {
            val result = repository.getToken()
            if (result.success){
                _tokenState.value = TokenUiState.Success(result)
            }else{
                _tokenState.value = TokenUiState.Error("Gagal mendapatkan token")
            }
        } catch (e: Exception) {
            Log.e("TokenViewModel", "Error getting token", e)
            if (e is HttpException && (e.code() == 401 || e.code() == 403)) {
                _tokenState.value = TokenUiState.Error("SESSION_EXPIRED")
            } else {
                _tokenState.value = TokenUiState.Error("Gagal mendapatkan token")
            }
        }
    }
}
