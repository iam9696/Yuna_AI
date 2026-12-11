# Technology: Ionic

Constraints for apps that use Ionic Framework:
- `ion-router-outlet` (`IonRouterOutlet` in React and Vue) renders the routed pages; the framework router's plain outlet does not.
- With Ionic React or Ionic Vue, each routed page renders `IonPage` as its root element.
- A page has one `ion-content` holding its scrollable content, after `ion-header` and before `ion-footer`.
- Anything that runs every time a page is shown goes in the Ionic page lifecycle (`ionViewWillEnter` or `ionViewDidEnter`; `useIonViewWillEnter` in React, `onIonViewWillEnter` in Vue) and not in the component's mount.
- Styling an Ionic component goes through its CSS custom properties (`--background`, `--color`) and its shadow parts (`::part`); no selector reaches into its shadow root.
