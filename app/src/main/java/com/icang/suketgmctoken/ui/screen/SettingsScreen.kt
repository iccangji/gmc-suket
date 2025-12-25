package com.icang.suketgmctoken.ui.screen


import android.net.Uri
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.navigation.NavHostController
import coil.compose.AsyncImagePainter
import coil.compose.rememberAsyncImagePainter
import com.icang.suketgmctoken.data.entity.ProfileResponse
import com.icang.suketgmctoken.ui.view_model.SettingsUiState
import com.icang.suketgmctoken.ui.view_model.SettingsViewModel
import com.icang.suketgmctoken.utils.uriToFile
import java.io.File

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SettingsScreen(navController: NavHostController, vm: SettingsViewModel) {
    val context = LocalContext.current

    val profileDataState by vm.profileDataState.collectAsState()
    val updateState by vm.updateState.collectAsState()
    val passwordState by vm.passwordState.collectAsState()

    var userProfile by remember { mutableStateOf<ProfileResponse?>(null) }

    var name by remember(userProfile?.name) { mutableStateOf(userProfile?.name ?: "") }
    var phone by remember(userProfile?.phone) { mutableStateOf(userProfile?.phone ?: "") }

    var showPasswordDialog by remember { mutableStateOf(false) }
    var selectedImageUri by remember { mutableStateOf<Uri?>(null) }
    var imageFile: File? by remember { mutableStateOf(null) }

    val galleryLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.GetContent()
    ) { uri: Uri? ->
        selectedImageUri = uri
        uri?.let {
            imageFile = uriToFile(context, it)
        }
    }

    LaunchedEffect(profileDataState) {
        when (val state = profileDataState) {
            is SettingsUiState.Success -> {
                userProfile = state.data
            }
            is SettingsUiState.Error -> {
                Toast.makeText(context, state.message, Toast.LENGTH_LONG).show()
            }
            else -> {}
        }
    }

    LaunchedEffect(updateState) {
        when(val state = updateState) {
            is SettingsUiState.Success -> {
                Toast.makeText(context, state.data.message, Toast.LENGTH_SHORT).show()
                vm.resetUpdateState()
            }
            is SettingsUiState.Error -> {
                Toast.makeText(context, state.message, Toast.LENGTH_LONG).show()
                vm.resetUpdateState()
            }
            else -> {}
        }
    }

    LaunchedEffect(passwordState) {
        when (val state = passwordState) {
            is SettingsUiState.Success -> {
                Toast.makeText(context, state.data, Toast.LENGTH_SHORT).show()
                showPasswordDialog = false
                vm.resetPasswordState()
            }
            is SettingsUiState.Error -> {
                Toast.makeText(context, state.message, Toast.LENGTH_SHORT).show()
            }
            else -> { }
        }
    }

    Scaffold(topBar = {
        TopAppBar(title = { Text("Pengaturan") }, navigationIcon = {
            IconButton(onClick = { navController.navigateUp() }) {
                Icon(Icons.Default.ArrowBack, contentDescription = "Back")
            }
        })
    }) { padding ->
        Box(modifier = Modifier.fillMaxSize()) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(padding)
                    .padding(16.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Box(
                    modifier = Modifier
                        .size(120.dp),
                    contentAlignment = Alignment.BottomEnd
                ) {
                    val painter = rememberAsyncImagePainter(
                        model = selectedImageUri ?: userProfile?.photo
                    )
                    val painterState = painter.state

                    Image(
                        painter = painter,
                        contentDescription = "Foto Profil",
                        modifier = Modifier
                            .matchParentSize()
                            .clip(CircleShape)
                            .background(MaterialTheme.colorScheme.surfaceVariant),
                        contentScale = ContentScale.Crop
                    )

                    if (painterState is AsyncImagePainter.State.Loading) {
                        CircularProgressIndicator(
                            modifier = Modifier.align(Alignment.Center)
                        )
                    }

                    IconButton(
                        onClick = { galleryLauncher.launch("image/*") },
                        modifier = Modifier
                            .background(
                            MaterialTheme.colorScheme.primary.copy(alpha = 0.5f),
                                CircleShape
                            )
                            .padding(0.dp)
                    ){
                        Icon(
                            Icons.Default.Edit,
                            contentDescription = "Ubah Foto",
                            tint = MaterialTheme.colorScheme.onPrimary
                        )
                    }
                }
                Spacer(Modifier.height(24.dp))

                val isLoading = profileDataState is SettingsUiState.Loading || updateState is SettingsUiState.Loading

                OutlinedTextField(
                    value = name,
                    onValueChange = { name = it },
                    label = { Text("Nama") },
                    modifier = Modifier.fillMaxWidth(),
                    enabled = !isLoading
                )
                Spacer(Modifier.height(8.dp))
                OutlinedTextField(
                    value = phone,
                    onValueChange = { phone = it },
                    label = { Text("Nomor HP") },
                    modifier = Modifier.fillMaxWidth(),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone),
                    enabled = !isLoading
                )

                Spacer(Modifier.height(12.dp))
                Button(
                    modifier = Modifier.fillMaxWidth(),
                    enabled = !isLoading,
                    onClick = {
                        vm.updateProfile(name.trim(), phone.trim(), imageFile)
                    }) {
                    Text("Simpan")
                }
                Spacer(Modifier.height(32.dp))
                Button(modifier = Modifier.fillMaxWidth(), onClick = {
                    showPasswordDialog = true
                }) { Text("Ubah Password") }
            }

            if (profileDataState is SettingsUiState.Loading || updateState is SettingsUiState.Loading) {
                CircularProgressIndicator(modifier = Modifier.align(Alignment.Center))
            }
        }
    }

    if (showPasswordDialog) {
        ChangePasswordDialog(
            passwordState = passwordState,
            onDismiss = { showPasswordDialog = false },
            onConfirm = { oldPassword, newPassword ->
                vm.changePassword(oldPassword, newPassword)
            }
        )
    }
}

@Composable
fun ChangePasswordDialog(passwordState: SettingsUiState<String>, onDismiss: () -> Unit, onConfirm: (String, String) -> Unit) {
    var oldPassword by remember { mutableStateOf("") }
    var newPassword by remember { mutableStateOf("") }
    var confirmNewPassword by remember { mutableStateOf("") }
    val isError = newPassword.isNotEmpty() && newPassword != confirmNewPassword

    val isLoading = passwordState is SettingsUiState.Loading

    AlertDialog(
        onDismissRequest = { if (!isLoading) onDismiss() },
        title = { Text("Ubah Password") },
        text = {
            Column {
                OutlinedTextField(
                    value = oldPassword,
                    onValueChange = { oldPassword = it },
                    label = { Text("Password Lama") },
                    visualTransformation = PasswordVisualTransformation(),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
                    enabled = !isLoading
                )
                Spacer(Modifier.height(8.dp))
                OutlinedTextField(
                    value = newPassword,
                    onValueChange = { newPassword = it },
                    label = { Text("Password Baru") },
                    visualTransformation = PasswordVisualTransformation(),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
                    enabled = !isLoading
                )
                Spacer(Modifier.height(8.dp))
                OutlinedTextField(
                    value = confirmNewPassword,
                    onValueChange = { confirmNewPassword = it },
                    label = { Text("Konfirmasi Password Baru") },
                    visualTransformation = PasswordVisualTransformation(),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
                    isError = isError,
                    enabled = !isLoading,
                    supportingText = {
                        if (isError) {
                            Text("Password tidak cocok")
                        }
                    }
                )
            }
        },
        confirmButton = {
            Button(
                onClick = { onConfirm(oldPassword, newPassword) },
                enabled = !isLoading && oldPassword.isNotEmpty() && newPassword.isNotEmpty() && newPassword == confirmNewPassword
            ) {
                if(isLoading) {
                    CircularProgressIndicator(modifier = Modifier.size(24.dp))
                } else {
                    Text("Simpan")
                }
            }
        },
        dismissButton = {
            TextButton(
                onClick = onDismiss,
                enabled = !isLoading
            ) {
                Text("Batal")
            }
        }
    )
}

