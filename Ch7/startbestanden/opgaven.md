# Oefenopgaven · AI als privéleraar

Zes fictieve opgaven uit elektronica en netwerken, van het niveau van je eerste jaar. Het leerpad zegt in welke stap je welke opgave gebruikt. Opgave 5 en 6 zijn de twee keuzes voor de uitdaging.

| # | Type | Stap in het leerpad |
| --- | --- | --- |
| 1 | Theorievraag elektronica | 3 |
| 2 | Theorievraag netwerken | 5 |
| 3 | Kleine oefening elektronica | 2 en 6 |
| 4 | Kleine oefening netwerken | 4 |
| 5 | Grote taak elektronica | 8 · uitdaging A |
| 6 | Grote taak netwerken | 8 · uitdaging B |

## Opgave 1 · Theorievraag elektronica

> Een spanningsdeler met R1 en R2 levert onbelast 5 V over R2. Je sluit een lamp op de uitgang aan. De spanning over R2 zakt naar 4,2 V. Verklaar waarom de spanning daalt.

## Opgave 2 · Theorievraag netwerken

> Een schoolnetwerk heeft twee switches die aan elkaar hangen. Op switch 1 staan pc1, pc2 en pc4. Op switch 2 staan pc3 en pc5. pc1 stuurt een ARP-broadcast. Verklaar waarom pc5 die broadcast ontvangt, en waarom je een router nodig hebt om het broadcast-domein te splitsen.

```text
   pc1 ─┐
   pc2 ─┼── switch 1 ────── switch 2 ─┬── pc3
   pc4 ─┘                              └── pc5
```

## Opgave 3 · Kleine oefening elektronica

> Bereken de totale stroom en de stroom door R3 in de schakeling hieronder. De bron levert 12 V.

```text
          R1 = 220 Ω
   ┌──────/\/\/──────┬────────────┐
   │                 │            │
   │               R2 = 470 Ω   R3 = 1 kΩ
   │                 │            │
   │                 └─────┬──────┘
   │                       │
  (+)                      │
 12 V                      │
  (−)                      │
   └───────────────────────┘
```

## Opgave 4 · Kleine oefening netwerken

> Je krijgt het netwerk 192.168.10.0/24. Je moet vier subnetten maken voor vier afdelingen met elk maximaal 50 hosts. Bepaal het subnetmasker, de netwerkadressen, de bruikbare hostrange en het broadcastadres van elk subnet.

## Opgave 5 · Grote taak elektronica (uitdaging A)

> Ontwerp een eenvoudige 5 V-voeding die maximaal 500 mA levert, gevoed uit 230 V AC. Kies de transformator, de bruggelijkrichter, de afvlakcondensator en de regelaar. Onderbouw elke keuze met een berekening.

```text
┌───────────┐   ┌──────────────┐   ┌───────────────┐   ┌──────────────┐   ┌───────────┐
│ 230 V AC  │──▶│ transformator│──▶│ bruggelijk-   │──▶│ afvlak-      │──▶│ 7805      │──▶ 5 V DC
│           │   │ 230/9 V~     │   │ richter       │   │ condensator  │   │ regelaar  │
└───────────┘   └──────────────┘   └───────────────┘   └──────────────┘   └───────────┘
```

```text
  V_in ──┬────────┐
         │      ┌─┴─┐
        === C1  │IN │
         │      │   ├──┬──── 5 V
        GND     │GND│  │
                └─┬─┘ === C2
                  │    │
                 GND   GND
```

## Opgave 6 · Grote taak netwerken (uitdaging B)

> Ontwerp het netwerk voor een kleine school met drie lokalen (elk 20 pc's), een serverlokaal en wifi. Je krijgt 192.168.20.0/24 en één internetrouter. Teken de topologie, maak een IP-plan en onderbouw je keuzes.

```text
                     ┌──────────────┐
                     │   Internet   │
                     └──────┬───────┘
                            │
                     ┌──────┴───────┐
                     │    Router    │
                     └──────┬───────┘
                            │
                     ┌──────┴───────┐
                     │ Core switch  │
                     └─┬──┬──┬──┬──┘
        ┌──────────────┘  │  │  └───────────────┐
  ┌─────┴─────┐  ┌────────┴──┐  ┌──────┴─────┐  ┌──────┴───────┐
  │ Lokaal 1  │  │ Lokaal 2  │  │ Lokaal 3   │  │ Serverlokaal │
  │ switch    │  │ switch    │  │ switch     │  │ switch       │
  └─────┬─────┘  └─────┬─────┘  └─────┬──────┘  └──────┬───────┘
    20 pc's        20 pc's        20 pc's         servers + AP
```
