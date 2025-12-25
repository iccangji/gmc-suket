package com.icang.suketgmctoken.data.entity

import com.google.gson.annotations.SerializedName

data class TokenResponse(

	@field:SerializedName("success")
	val success: Boolean = false,

	@field:SerializedName("user")
	val user: String? = null,

	@field:SerializedName("token")
	val token: String? = null,

	@field:SerializedName("status")
	val status: String? = null,

	@field:SerializedName("timestamp")
	val timestamp: String? = null,

	@field:SerializedName("message")
	val message: String? = null
)
