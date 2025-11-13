package com.getgrocery;
import io.realm.react.RealmReactPackage;
import com.oblador.vectoricons.VectorIconsPackage;
import com.facebook.react.ReactPackage;
import com.RNFetchBlob.RNFetchBlobPackage;
import com.reactnativenavigation.NavigationApplication;
import com.dieam.reactnativepushnotification.ReactNativePushNotificationPackage;
import com.geektime.rnonesignalandroid.ReactNativeOneSignalPackage;
import com.agontuk.RNFusedLocation.RNFusedLocationPackage;
import com.oblador.shimmer.RNShimmerPackage;
import org.devio.rn.splashscreen.SplashScreenReactPackage;

import java.util.Arrays;
import java.util.List;

import com.crashlytics.android.Crashlytics;
import io.fabric.sdk.android.Fabric;
import com.smixx.fabric.FabricPackage;

public class MainApplication extends NavigationApplication {
    @Override
    public boolean isDebug() {
        return BuildConfig.DEBUG;
    }

    protected List<ReactPackage> getPackages() {
         return Arrays.<ReactPackage>asList(
             new RealmReactPackage(),
             new VectorIconsPackage(),
             new ReactNativePushNotificationPackage(),
             new FabricPackage(),
             new RNFetchBlobPackage(),
             new ReactNativeOneSignalPackage(),
             new RNFusedLocationPackage(),
             new RNShimmerPackage(),
             new SplashScreenReactPackage()
         );
     }

     @Override
     public List<ReactPackage> createAdditionalReactPackages() {
         return getPackages();
     }

}
