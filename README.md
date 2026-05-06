Cloud Computing Projekt

1. Anwendung
Es wurde eine einfache Web-Anwendung mit Node.js erstellt, die eine Textnachricht im Browser ausgibt.

2. Cloud-Grundlagen
Die Arbeitsumgebung wurde in der Google Cloud Platform eingerichtet. 
Die Nutzung erfolgte sowohl über die Web-Konsole als auch über die gcloud CLI in der Cloud Shell. 
Zur Kostenkontrolle wurden Budgetwarnungen eingerichtet.

3. IaaS (Compute Engine)
Die Anwendung wurde auf einer virtuellen Maschine bereitgestellt. 
Die Installation und Konfiguration erfolgte manuell über SSH. 
Der Zugriff erfolgt über die externe IP-Adresse und einen freigegebenen Port.

4. PaaS (App Engine)
Die Anwendung wurde auf Google App Engine deployt. 
Dabei ist keine manuelle Serververwaltung notwendig. 
Die Plattform übernimmt Skalierung und Betrieb automatisch.

5. FaaS (Cloud Functions)
Eine serverlose Funktion wurde erstellt, die per HTTP-Request ausgelöst wird. 
Die Funktion gibt eine Textnachricht zurück.

6. Container
Die Anwendung wurde mit Docker containerisiert.

Cloud Run:
Deployment eines Containers als serverloser Dienst.

Kubernetes (GKE):
Deployment in einem Kubernetes-Cluster zur Orchestrierung von Containern.

7. Vergleich der Modelle
IaaS: volle Kontrolle, hoher Aufwand
PaaS: einfache Nutzung, weniger Kontrolle
FaaS: kein Server nötig, eventbasiert
Container: portabel, aber komplexer

8. Fazit
Die verschiedenen Cloud-Modelle unterscheiden sich im Betriebsaufwand und der Kontrolle über die Infrastruktur.
