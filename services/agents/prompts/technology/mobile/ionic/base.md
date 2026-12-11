# Technology: Ionic

Constraints for apps built with Ionic Framework:
- Routed pages are rendered through `ion-router-outlet` (`IonRouterOutlet` in React and Vue), not through the plain outlet of the framework's router.
- In Ionic React and Ionic Vue, the root element of every routed page is `IonPage`.
- The scrollable content of a page lives inside one `ion-content`, placed after `ion-header` and before `ion-footer`.
- Work that must run each time a page becomes visible uses the Ionic page lifecycle (`ionViewWillEnter` or `ionViewDidEnter`; `useIonViewWillEnter` in React, `onIonViewWillEnter` in Vue), not the component's mount.
- Ionic components are styled through their CSS custom properties (`--background`, `--color`) and their shadow parts (`::part`), never by selecting elements inside their shadow root.
