package com.icang.suketgmctoken.data.repository

import android.content.Context
import com.icang.suketgmctoken.BuildConfig
import com.icang.suketgmctoken.data.api.ApiClient
import com.icang.suketgmctoken.data.entity.ChangePasswordRequest
import com.icang.suketgmctoken.data.entity.ChangePasswordResponse
import com.icang.suketgmctoken.data.entity.LoginRequest
import com.icang.suketgmctoken.data.entity.LoginResponse
import com.icang.suketgmctoken.data.entity.ProfileResponse
import com.icang.suketgmctoken.data.entity.TokenResponse
import com.icang.suketgmctoken.data.entity.UpdateProfileResponse
import com.icang.suketgmctoken.data.local.UserPreferences
import kotlinx.coroutines.flow.first
import okhttp3.MediaType.Companion.toMediaTypeOrNull
import okhttp3.MultipartBody
import okhttp3.RequestBody
import okhttp3.RequestBody.Companion.asRequestBody
import okhttp3.RequestBody.Companion.toRequestBody
import java.io.File

class DataRepository(
    private val prefs: UserPreferences
) {
    val api = ApiClient.instance

    val storageUrl = BuildConfig.STORAGE_URL

    val tokenFlow = prefs.getToken

    suspend fun saveToken(token: String){
        prefs.saveToken(token)
    }
    suspend fun login(username: String, password: String): LoginResponse {
        val result = api.login(LoginRequest(username, password))
        return result
    }

    suspend fun logout() {
        prefs.clear()
    }

    suspend fun updateProfile(
        name: String,
        phone: String,
        photoFile: File?
    ): UpdateProfileResponse {

        val nameBody = name.toRequestBody("text/plain".toMediaTypeOrNull())
        val phoneBody = phone.toRequestBody("text/plain".toMediaTypeOrNull())

        val photoPart = photoFile?.let { file ->
            val requestFile: RequestBody =
                file.asRequestBody("image/*".toMediaTypeOrNull())
            MultipartBody.Part.createFormData(
                "photo",
                file.name,
                requestFile
            )
        }

        val result = api.updateProfile(
            auth = "Bearer ${prefs.getToken.first()}",
            name = nameBody,
            phone = phoneBody,
            photo = photoPart
        )

        return result
    }


    suspend fun changePassword(oldPassword: String, newPassword: String): ChangePasswordResponse {
        val result = api.changePassword(
            auth = "Bearer ${prefs.getToken.first()}",
            body = ChangePasswordRequest(
                currentPassword = oldPassword,
                newPassword = newPassword,
                newPasswordConfirmation = newPassword
            )
        )
        return result
    }


    suspend fun generateToken(): TokenResponse {
        val result = api.generateToken(
            auth = "Bearer ${prefs.getToken.first()}"
        )
        return result
    }

    suspend fun getToken(): TokenResponse {
        val result = api.getToken(
            auth = "Bearer ${prefs.getToken.first()}"
        )
        return result
    }

    suspend fun getProfile(): ProfileResponse {
        val result = api.getUser(
            auth = "Bearer ${prefs.getToken.first()}"
        )
        return result
    }

    companion object {
        @Volatile
        private var INSTANCE: DataRepository? = null

        fun getInstance(context: Context): DataRepository {
            return INSTANCE ?: synchronized(this) {
                val instance = DataRepository(
                    UserPreferences.getInstance(context)
                )
                INSTANCE = instance
                instance
            }
        }
    }
}