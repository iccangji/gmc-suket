package com.icang.suketgmctoken.data.entity

import com.google.gson.annotations.SerializedName

data class ChangePasswordRequest(

	@field:SerializedName("new_password_confirmation")
	val newPasswordConfirmation: String? = null,

	@field:SerializedName("new_password")
	val newPassword: String? = null,

	@field:SerializedName("current_password")
	val currentPassword: String? = null
)
