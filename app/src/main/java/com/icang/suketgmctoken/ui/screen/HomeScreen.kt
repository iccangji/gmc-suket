package com.icang.suketgmctoken.ui.screen

import android.content.Intent
import android.widget.Toast
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.MoreVert
import androidx.compose.material3.*
import androidx.compose.material3.pulltorefresh.PullToRefreshBox
import androidx.compose.runtime.*
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.navigation.NavHostController
import com.icang.suketgmctoken.ui.view_model.AuthViewModel
import com.icang.suketgmctoken.ui.view_model.TokenUiState
import com.icang.suketgmctoken.ui.view_model.TokenViewModel
import kotlinx.coroutines.launch
import kotlin.let

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun HomeScreen(navController: NavHostController, vm: TokenViewModel, authVm: AuthViewModel) {
    val context = LocalContext.current
    var showMenu by remember { mutableStateOf(false) }
    val tokenState by vm.tokenState.collectAsState()

    var lastToken: String? by remember { mutableStateOf("") }
    var welcome: String? by remember { mutableStateOf("") }
    var tokenStatus: String? by remember { mutableStateOf("unused") }

    val isLoading by remember {
        derivedStateOf { tokenState is TokenUiState.Loading }
    }
    var isRefreshing by remember { mutableStateOf(false) }

    val coroutineScope = rememberCoroutineScope()


    LaunchedEffect(Unit) {
        vm.getToken()
    }

    LaunchedEffect(tokenState) {
        when (val state = tokenState) {
            is TokenUiState.Success -> {
                isRefreshing = false
                lastToken = state.token.token
                welcome = "Selamat datang, ${state.token.user}!"
                tokenStatus = state.token.status
                if (state.token.token != lastToken && lastToken?.isNotEmpty() == true) {
                    Toast.makeText(context, "Token baru berhasil dibuat!", Toast.LENGTH_SHORT).show()
                }
            }
            is TokenUiState.Error -> {
                isRefreshing = false
                if(state.error == "SESSION_EXPIRED") {
                    Toast.makeText(context, "Sesi telah berakhir, silakan login kembali.", Toast.LENGTH_LONG).show()
                    authVm.logout()
                    navController.navigate("login") {
                        popUpTo(0) { inclusive = true }
                    }
                }else{
                    Toast.makeText(context, state.error, Toast.LENGTH_SHORT).show()
                }

            }
            else -> {  }
        }
    }

    Scaffold(topBar = {
        TopAppBar(
            title = { Text("Suket GMC Token") },
            actions = {
                IconButton(onClick = { showMenu = true }) {
                    Icon(Icons.Default.MoreVert, contentDescription = "Menu")
                }
                DropdownMenu(
                    expanded = showMenu,
                    onDismissRequest = { showMenu = false }
                ) {
                    DropdownMenuItem(
                        text = { Text("Pengaturan") },
                        onClick = {
                            showMenu = false
                            navController.navigate("settings")
                        }
                    )
                    DropdownMenuItem(
                        text = { Text("Keluar") },
                        onClick = {
                            showMenu = false
                            authVm.logout()
                            navController.navigate("login") {
                                popUpTo(0) { inclusive = true }
                            }
                        }
                    )
                }
            }
        )
    }) { padding ->
        PullToRefreshBox(
            modifier = Modifier.padding(padding),
            isRefreshing = isRefreshing,
            onRefresh = {
                coroutineScope.launch {
                    isRefreshing = true
                    vm.getToken()
                }
            }
        ){
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .verticalScroll(rememberScrollState()),
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp)
                ) {
                    Card(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(4.dp)
                    ) {
                        Column(modifier = Modifier.padding(12.dp)) {
                            welcome?.let { Text(it) }
                        }
                    }

                    Spacer(Modifier.height(16.dp))

                    Button(
                        modifier = Modifier.fillMaxWidth(),
                        onClick = {
                            vm.generateToken()
                        },
                        enabled = !isLoading
                    ) {
                        Text("Generate Token")
                    }

                    Spacer(Modifier.height(12.dp))

                    if (lastToken?.isNotBlank() == true) {
                        val cardColors = if (tokenStatus.equals("used", ignoreCase = true)) {
                            CardDefaults.cardColors(
                                containerColor = MaterialTheme.colorScheme.errorContainer,
                                contentColor = MaterialTheme.colorScheme.onErrorContainer
                            )
                        } else {
                            CardDefaults.cardColors()
                        }
                        Card(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(4.dp),
                            colors = cardColors
                        ) {
                            Column(
                                modifier = Modifier.padding(12.dp),
                                verticalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text(
                                        "Token:",
                                        fontWeight = FontWeight.Bold
                                    )
                                    if(tokenStatus.equals("used", ignoreCase = true)){
                                        Text(
                                            "Sudah digunakan",
                                            style = MaterialTheme.typography.bodyMedium,
                                            fontStyle = FontStyle.Italic
                                        )
                                    }
                                }
                                lastToken?.let {
                                    Text(
                                        it,
                                        style = MaterialTheme.typography.headlineMedium,
                                        modifier = Modifier.padding(vertical = 4.dp)
                                    )
                                }
                                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                    Button(onClick = {
                                        val clipboard = context.getSystemService(android.content.ClipboardManager::class.java)
                                        val clip = android.content.ClipData.newPlainText("token", lastToken)
                                        clipboard.setPrimaryClip(clip)
                                        Toast.makeText(context, "Copied to clipboard", Toast.LENGTH_SHORT).show()
                                    }) { Text("Copy") }

                                    Button(onClick = {
                                        val send = Intent().apply {
                                            action = Intent.ACTION_SEND
                                            putExtra(Intent.EXTRA_TEXT, lastToken)
                                            type = "text/plain"
                                        }
                                        context.startActivity(Intent.createChooser(send, "Share token"))
                                    }) { Text("Share") }
                                }
                            }
                        }
                    }
                }

                if (isLoading && !isRefreshing) {
                    CircularProgressIndicator(modifier = Modifier.align(Alignment.Center))
                }
            }
        }
    }
}
