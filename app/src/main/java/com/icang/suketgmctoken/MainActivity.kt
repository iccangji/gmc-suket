package com.icang.suketgmctoken

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.ui.platform.LocalContext
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.icang.suketgmctoken.ui.screen.HomeScreen
import com.icang.suketgmctoken.ui.screen.LoginScreen
import com.icang.suketgmctoken.ui.screen.SettingsScreen
import com.icang.suketgmctoken.ui.screen.SplashScreen
import com.icang.suketgmctoken.ui.theme.AppTheme
import com.icang.suketgmctoken.ui.view_model.AuthViewModel
import com.icang.suketgmctoken.ui.view_model.SettingsViewModel
import com.icang.suketgmctoken.ui.view_model.TokenViewModel
import com.icang.suketgmctoken.ui.view_model.ViewModelFactory

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            AppTheme {
                val context = LocalContext.current
                val factory = ViewModelFactory.getInstance(context)

                val navController = rememberNavController()
                val authVm: AuthViewModel = viewModel(factory = factory)

                NavHost(navController = navController, startDestination = "splash") {
                    composable("splash") { SplashScreen(navController, authVm) }
                    composable("login") { LoginScreen(navController, authVm) }
                    composable("home") {
                        val tokenVm: TokenViewModel = viewModel(factory = factory)
                        HomeScreen(navController, tokenVm, authVm)
                    }
                    composable("settings") {
                        val settingsVm: SettingsViewModel = viewModel(factory = factory)
                        SettingsScreen(navController, settingsVm)
                    }
                }
            }
        }
    }
}