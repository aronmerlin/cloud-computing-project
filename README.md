# Cloud Computing Projekt

Projekt: Cloud Computing

Gruppe:
- Aron-Merlin Schlegel
- (ggf. weitere Namen)

Git-Repository:
https://github.com/aronmerlin/cloud-computing-project


## 1. Anwendung
Es wurde eine einfache Web-Anwendung mit Node.js entwickelt, die im Browser die Nachricht "Hallo aus der Cloud" ausgibt. 
Die Anwendung dient als Beispiel, um verschiedene Cloud-Modelle miteinander zu vergleichen.

## 2. Cloud-Grundlagen
Die Arbeitsumgebung wurde in der Google Cloud Platform eingerichtet. 
Die Nutzung erfolgte sowohl über die Web-Konsole als auch über die gcloud CLI in der Cloud Shell. 
Zur Kostenkontrolle wurden Budgetwarnungen eingerichtet.

## 3. IaaS (Compute Engine)
Die Anwendung wurde auf einer virtuellen Maschine (VM) bereitgestellt. 
Die Einrichtung erfolgte manuell über SSH. 
Der Webserver wurde direkt auf der VM gestartet und über die externe IP-Adresse sowie einen freigegebenen Port erreichbar gemacht.

Eigenschaften:
- volle Kontrolle über das System
- manuelle Konfiguration notwendig

## 4. PaaS (App Engine)
Die Anwendung wurde auf Google App Engine deployt. 
Die Plattform übernimmt die Verwaltung der Server sowie die automatische Skalierung.

Eigenschaften:
- kein direkter Zugriff auf Server notwendig
- vereinfachtes Deployment

## 5. FaaS (Cloud Functions)
Es wurde eine serverlose Funktion implementiert, die über einen HTTP-Trigger aufgerufen wird. 
Die Funktion gibt eine Textnachricht zurück.

Eigenschaften:
- keine Serververwaltung notwendig
- Ausführung erfolgt nur bei Bedarf
- geeignet für einfache, eventbasierte Logik

## 6. Container

### Docker
Die Anwendung wurde in einem Docker-Container verpackt, um eine portable und einheitliche Laufzeitumgebung zu schaffen.

### Cloud Run
Der Container wurde auf Cloud Run deployt. 
Cloud Run stellt Container serverlos bereit und skaliert automatisch.

Eigenschaften:
- einfache Bereitstellung
- automatische Skalierung
- keine Infrastrukturverwaltung notwendig

### Kubernetes (GKE)
Die Anwendung kann auch in einem Kubernetes-Cluster (Google Kubernetes Engine) betrieben werden. 
Hierbei wird der Container als Deployment ausgeführt und über einen Service erreichbar gemacht.

Beispielbefehle:
kubectl create deployment webapp --image=gcr.io/PROJECT-ID/webapp
kubectl expose deployment webapp --type=LoadBalancer --port=80

Eigenschaften:
- hohe Flexibilität und Skalierbarkeit
- komplexere Einrichtung
- geeignet für größere Anwendungen

## 7. Vergleich der Modelle

IaaS:
- Vorteil: volle Kontrolle
- Nachteil: hoher Verwaltungsaufwand

PaaS:
- Vorteil: einfache Nutzung
- Nachteil: eingeschränkte Kontrolle

FaaS:
- Vorteil: keine Server notwendig
- Nachteil: begrenzte Einsatzmöglichkeiten

Container (Cloud Run):
- Vorteil: portabel und skalierbar
- Nachteil: weniger Kontrolle als IaaS

Kubernetes:
- Vorteil: sehr flexibel und skalierbar
- Nachteil: hohe Komplexität

## 8. Fazit
Die verschiedenen Cloud-Modelle unterscheiden sich vor allem im Verwaltungsaufwand und im Grad der Kontrolle. 
IaaS bietet maximale Flexibilität, erfordert jedoch mehr Aufwand. 
PaaS und FaaS vereinfachen die Entwicklung erheblich. 
Containerlösungen bieten einen Mittelweg zwischen Kontrolle und Einfachheit, während Kubernetes besonders für komplexe Anwendungen geeignet ist.

