package com.icang.suketgmctoken.data.api

import com.icang.suketgmctoken.BuildConfig
import com.icang.suketgmctoken.data.entity.ChangePasswordRequest
import com.icang.suketgmctoken.data.entity.ChangePasswordResponse
import com.icang.suketgmctoken.data.entity.LoginRequest
import com.icang.suketgmctoken.data.entity.LoginResponse
import com.icang.suketgmctoken.data.entity.ProfileResponse
import com.icang.suketgmctoken.data.entity.TokenResponse
import com.icang.suketgmctoken.data.entity.UpdateProfileResponse
import okhttp3.MultipartBody
import okhttp3.OkHttpClient
import okhttp3.RequestBody
import okhttp3.logging.HttpLoggingInterceptor
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.Header
import retrofit2.http.Headers
import retrofit2.http.Multipart
import retrofit2.http.POST
import retrofit2.http.Part
import java.util.concurrent.TimeUnit

interface ApiService {
    @Headers("Accept: application/json")
    @POST("auth/login")
    suspend fun login(@Body body: LoginRequest): LoginResponse

    @Headers("Accept: application/json")
    @GET("token")
    suspend fun getToken(@Header("Authorization") auth: String): TokenResponse

    @Headers("Accept: application/json")
    @POST("token/generate")
    suspend fun generateToken(
        @Header("Authorization") auth: String
    ): TokenResponse

    @Headers("Accept: application/json")
    @GET("user")
    suspend fun getUser(@Header("Authorization") auth: String): ProfileResponse

    @Multipart
    @Headers("Accept: application/json")
    @POST("profile/update")
    suspend fun updateProfile(
        @Header("Authorization") auth: String,
        @Part("name") name: RequestBody,
        @Part("phone") phone: RequestBody,
        @Part photo: MultipartBody.Part? = null
    ): UpdateProfileResponse

    @Headers("Accept: application/json")
    @POST("profile/change-password")
    suspend fun changePassword(
        @Header("Authorization") auth: String,
        @Body body: ChangePasswordRequest
    ): ChangePasswordResponse
}


object ApiClient {
    const val API_URL = BuildConfig.API_URL

    private val okHttp = OkHttpClient.Builder()
        .addInterceptor(HttpLoggingInterceptor().apply {
            level = HttpLoggingInterceptor.Level.BODY
        })
        .connectTimeout(30, TimeUnit.SECONDS)
        .readTimeout(30, TimeUnit.SECONDS)
        .build()


    val instance: ApiService by lazy {
        Retrofit.Builder()
            .baseUrl(API_URL)
            .addConverterFactory(GsonConverterFactory.create())
            .client(okHttp)
            .build()
            .create(ApiService::class.java)
    }
}
