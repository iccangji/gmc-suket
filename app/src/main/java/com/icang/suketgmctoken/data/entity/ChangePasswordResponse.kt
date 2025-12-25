package com.icang.suketgmctoken.data.entity

import com.google.gson.annotations.SerializedName

data class ChangePasswordResponse(
	@field:SerializedName("success")
	val success: Boolean = false,
	@field:SerializedName("message")
	val message: String? = null
)
