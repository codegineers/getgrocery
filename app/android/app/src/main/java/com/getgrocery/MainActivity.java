package com.getgrocery;
import com.crashlytics.android.Crashlytics;
import com.reactnativenavigation.controllers.SplashActivity;
import org.devio.rn.splashscreen.SplashScreen;
import android.os.Bundle;

import io.fabric.sdk.android.Fabric;


public class MainActivity extends SplashActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        SplashScreen.show(this, true);  // here
        super.onCreate(savedInstanceState);
        Fabric.with(this, new Crashlytics());
    }
}
