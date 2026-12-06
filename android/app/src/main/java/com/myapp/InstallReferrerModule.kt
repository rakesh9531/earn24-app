package com.myapp

import com.android.installreferrer.api.InstallReferrerClient
import com.android.installreferrer.api.InstallReferrerStateListener
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class InstallReferrerModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = "PlayInstallReferrer"

  @ReactMethod
  fun getInstallReferrer(promise: Promise) {
    try {
      val referrerClient = InstallReferrerClient.newBuilder(reactContext).build()
      var settled = false

      fun closeQuietly() {
        try {
          referrerClient.endConnection()
        } catch (_: Exception) {}
      }

      referrerClient.startConnection(object : InstallReferrerStateListener {
        override fun onInstallReferrerSetupFinished(responseCode: Int) {
          if (settled) return
          settled = true
          try {
            if (responseCode == InstallReferrerClient.InstallReferrerResponse.OK) {
              val details = referrerClient.installReferrer
              val result = Arguments.createMap().apply {
                putString("installReferrer", details.installReferrer ?: "")
                putDouble("referrerClickTimestampSeconds", details.referrerClickTimestampSeconds.toDouble())
                putDouble("installBeginTimestampSeconds", details.installBeginTimestampSeconds.toDouble())
              }
              promise.resolve(result)
            } else {
              promise.resolve(Arguments.createMap().apply {
                putString("installReferrer", "")
                putInt("responseCode", responseCode)
              })
            }
          } catch (e: Exception) {
            promise.resolve(Arguments.createMap().apply {
              putString("installReferrer", "")
              putString("error", e.message ?: "referrer_read_error")
            })
          } finally {
            closeQuietly()
          }
        }

        override fun onInstallReferrerServiceDisconnected() {
          if (!settled) {
            settled = true
            promise.resolve(Arguments.createMap().apply {
              putString("installReferrer", "")
              putString("error", "service_disconnected")
            })
            closeQuietly()
          }
        }
      })
    } catch (e: Exception) {
      promise.resolve(Arguments.createMap().apply {
        putString("installReferrer", "")
        putString("error", e.message ?: "init_failed")
      })
    }
  }
}
