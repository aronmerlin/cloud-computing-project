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

# Cloud Computing Projekt

## 1. Anwendung
Es wurde eine einfache Webanwendung mit Node.js entwickelt.  
Die Anwendung stellt mehrere HTTP-Endpunkte bereit, über die Daten gespeichert und abgerufen werden können.

---

## 2. Verwendete Google Cloud Dienste
Im Rahmen des Projekts wurden verschiedene Dienste der Google Cloud Platform eingesetzt:

- Compute Engine (IaaS)  
- App Engine (PaaS)  
- Cloud Functions (FaaS)  
- Cloud Run (containerbasierte Ausführung)  
- Google Kubernetes Engine (GKE)  
- Firestore (NoSQL-Datenbank)  
- Cloud Storage (Objektspeicher)  
- Cloud SQL (relationale Datenbank, PostgreSQL)

---

## 3. IaaS – Compute Engine
Die Anwendung wurde auf einer virtuellen Maschine bereitgestellt.  
Die Installation und Konfiguration erfolgte manuell über SSH.  
Der Zugriff erfolgt über die externe IP-Adresse und einen freigegebenen Port.

---

## 4. PaaS – App Engine
Die Anwendung wurde auf Google App Engine deployt.  
Die Plattform übernimmt automatisch die Skalierung sowie den Betrieb der Anwendung, sodass keine manuelle Serververwaltung notwendig ist.

---

## 5. FaaS – Cloud Functions
Es wurde eine serverlose Funktion implementiert, die per HTTP-Request ausgelöst wird.  
Die Funktion verarbeitet eine Anfrage und gibt eine einfache Textantwort zurück.

---

## 6. Containerbasierte Deployments

### Cloud Run
Die Anwendung wurde in einem Docker-Container bereitgestellt und als serverloser Dienst über Cloud Run ausgeführt.  
Cloud Run übernimmt die automatische Skalierung und Ausführung der Container.

### Google Kubernetes Engine (GKE)
Zusätzlich wurde die Anwendung in einem Kubernetes-Cluster deployt.  
Google Kubernetes Engine übernimmt dabei die Orchestrierung, Verwaltung und Skalierung der Container.

---

## 7. Persistenz

### Firestore
- Speicherung von Todo-Daten (NoSQL)  
- Zugriff über HTTP-Endpunkte der Anwendung  

### Cloud Storage
- Speicherung von Dateien (z. B. Textdateien)  
- Upload erfolgt über die Anwendung  

### Cloud SQL (PostgreSQL)
- Verwendung einer relationalen Datenbank  
- Erstellung einer Tabelle `users`  
- Zugriff über Node.js mittels `pg`-Bibliothek  

---

## 8. Vergleich der Modelle

| Modell | Vorteil | Nachteil |
|--------|--------|---------|
| IaaS | Hohe Kontrolle über Infrastruktur | Hoher Verwaltungsaufwand |
| PaaS | Einfache Nutzung und Deployment | Eingeschränkte Kontrolle |
| FaaS | Keine Serververwaltung notwendig | Begrenzte Flexibilität |
| Container (Cloud Run) | Gute Skalierbarkeit und Portabilität | Mittlerer Konfigurationsaufwand |
| Kubernetes (GKE) | Hohe Skalierbarkeit und Flexibilität | Hoher Komplexitätsgrad |

---

## 9. Fazit
Die verschiedenen Cloud-Modelle unterscheiden sich insbesondere im Grad der Kontrolle sowie im Betriebsaufwand.  
Während IaaS eine vollständige Kontrolle über die Infrastruktur ermöglicht, bieten PaaS und FaaS eine deutlich einfachere und schnellere Bereitstellung.  
Containerbasierte Lösungen wie Cloud Run und Kubernetes stellen einen Mittelweg dar, indem sie sowohl Flexibilität als auch Skalierbarkeit bieten.

