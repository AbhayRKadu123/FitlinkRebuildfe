
package com.fitlink.stepcounter

import android.content.Context
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule

class StepCounterModule(
    private val reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext), SensorEventListener {

    private val sensorManager =
        reactContext.getSystemService(Context.SENSOR_SERVICE) as SensorManager

    private val stepSensor =
        sensorManager.getDefaultSensor(Sensor.TYPE_STEP_COUNTER)

    override fun getName(): String = "StepCounter"

    @ReactMethod
    fun startTracking(promise: Promise) {
        if (stepSensor == null) {
            promise.reject("SENSOR_UNAVAILABLE", "Step counter sensor not available")
            return
        }

        val registered = sensorManager.registerListener(
            this,
            stepSensor,
            SensorManager.SENSOR_DELAY_NORMAL
        )

        if (registered) {
            promise.resolve("Step tracking started")
        } else {
            promise.reject("SENSOR_ERROR", "Unable to register step sensor")
        }
    }

    @ReactMethod
    fun stopTracking(promise: Promise) {
        sensorManager.unregisterListener(this)
        promise.resolve("Step tracking stopped")
    }

    @ReactMethod
    fun isSensorAvailable(promise: Promise) {
        promise.resolve(stepSensor != null)
    }

    override fun onSensorChanged(event: SensorEvent?) {
        if (event?.sensor?.type == Sensor.TYPE_STEP_COUNTER) {
            val steps = event.values[0].toDouble()

            sendEvent("stepCount", steps)
        }
    }

    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) {}

    private fun sendEvent(eventName: String, value: Double) {
        if (reactContext.hasActiveReactInstance()) {
            reactContext
                .getJSModule(
                    DeviceEventManagerModule.RCTDeviceEventEmitter::class.java
                )
                .emit(eventName, value)
        }
    }

    override fun invalidate() {
        sensorManager.unregisterListener(this)
        super.invalidate()
    }
}
