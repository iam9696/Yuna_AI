# Technology: Ionic review

An app built with Ionic Framework is defective when:
- routed pages are rendered through the framework router's plain outlet instead of `ion-router-outlet` or `IonRouterOutlet`;
- in Ionic React or Ionic Vue, a routed page has a root element other than `IonPage`;
- a page's scrollable content sits outside `ion-content`, the page holds more than one `ion-content`, or `ion-content` is not between `ion-header` and `ion-footer`;
- work that must run each time a page is shown sits in the component's mount instead of the Ionic page lifecycle;
- a style rule selects elements inside an Ionic component's shadow root instead of using its CSS custom properties or its shadow parts.
