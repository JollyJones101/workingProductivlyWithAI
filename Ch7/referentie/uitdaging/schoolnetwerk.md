# Uitdaging B · Schoolnetwerk

Referentie-uitwerking. Jouw indeling mag afwijken, zolang subnetten niet overlappen en elke keuze aan een eis hangt. Het aantal wifitoestellen staat niet in de opgave: hier is 50 aangenomen.

## IP-plan voor 192.168.20.0/24

| VLAN | Subnet | Bruikbaar | Hosts | Broadcast | Waarom |
| --- | --- | --- | --- | --- | --- |
| 10 · Lokaal 1 | 192.168.20.0/27 | 30 | .1 – .30 | .31 | 20 pc's, met ruimte voor een printer en een docenttoestel |
| 20 · Lokaal 2 | 192.168.20.32/27 | 30 | .33 – .62 | .63 | idem |
| 30 · Lokaal 3 | 192.168.20.64/27 | 30 | .65 – .94 | .95 | idem |
| 40 · Servers | 192.168.20.96/28 | 14 | .97 – .110 | .111 | enkele servers, vaste adressen |
| 50 · Wifi | 192.168.20.128/26 | 62 | .129 – .190 | .191 | aangenomen: 50 toestellen |
| vrij | 192.168.20.192/27 en .224/27 | | | | een vierde lokaal past op .192/27 |

## Keuzes

- **Een VLAN per lokaal, servers en wifi:** elk VLAN is een eigen broadcast-domein. Je beperkt broadcasts en kunt per groep regels zetten, bijvoorbeeld dat leerlingen niet aan het beheer van de servers kunnen.
- **De router** routeert tussen de VLAN's (router-on-a-stick via een trunk naar de core switch) en naar het internet.
- **Uplinks** tussen core en access switches zijn trunks die de VLAN's dragen.

## De fouten in antwoord G

1. **«Een /27 geeft 32 bruikbare hostadressen.»** Een /27 heeft 32 adressen, maar het netwerk- en broadcastadres vallen weg: **30** bruikbaar.
2. **«Je /24 is vol, een vierde lokaal past niet meer.»** De vier subnetten gebruiken .0 tot .111. Vanaf .112 is alles nog vrij, dus .192/27 (of .128/27 als je de wifi elders zet) is beschikbaar.

## Examenvraag uit antwoord G

40 pc's passen niet in een /27, want die heeft maar 30 bruikbare adressen. Je hebt een /26 nodig: 64 adressen, 62 bruikbaar.
