# [UNLPBot]

[DESCRIPCIÓN_CORTA_DEL_PROYECTO]

Basado en el proyecto original de Ardublockly, este fork extiende y modifica la experiencia de programación visual para Arduino mediante bloques personalizados, mejoras de interfaz y nuevas funcionalidades orientadas a robótica y educación.

![Screenshot principal](ardublockly/img/unlpbot_icon.svg)

---

# Características

- Programación visual mediante bloques drag-and-drop
- Generación automática de código Arduino
- Bloques personalizados para robótica
- Compatibilidad con múltiples placas Arduino
- Guardado y carga de proyectos visuales
- Interfaz modificada y personalizable
- Soporte para Windows / Linux / macOS
- Basado en Blockly y Ardublockly

---

# Instalación

## Clonar el repositorio

Este proyecto utiliza submódulos de Git, por lo que es importante clonarlo correctamente:

```bash
git clone https://github.com/SimonMcGovern/unlpbot.git
cd ardublockly
git submodule update --init --recursive
```

---

## Requisitos

- Python 3.x
- Arduino IDE 1.8+ o Arduino CLI
- Navegador moderno (Chrome recomendado)

---

## Ejecutar el proyecto

```bash
python start.py
```

Luego abrir:

```txt
http://localhost:8000
```

---

# Funcionalidades añadidas en este fork

## Interfaz

- Cambio del idioma por defecto
- Toolbox reorganizada
- Separadores visuales entre categorías
- Persistencia automática de bloques
- Personalización de iconos y branding

## Bloques personalizados

- Movimiento de robot
- Giro izquierda/derecha
- Control PWM
- Sensores ultrasónicos
- Nuevos bloques de entrada/salida

## Sistema de proyectos

- Exportación e importación de bloques XML
- Guardado automático local
- Recuperación de sesión tras refrescar la página

---

# Estructura del proyecto

```txt
├── app/
├── blockly/
├── closures-library/
├── docs/
├── msg/
├── server/
├── start.py
└── README.md
```

---

# Desarrollo

## Ejecutar en modo desarrollo

```bash
python start.py
```

## Actualizar submódulos

```bash
git submodule update --recursive --remote
```

---

# Créditos

Este proyecto está basado en:

- Blockly — https://developers.google.com/blockly/
- Ardublockly — https://github.com/carlosperate/ardublockly
- BlocklyDuino — https://github.com/BlocklyDuino/BlocklyDuino

---

# Licencia

Este proyecto deriva de Ardublockly, distribuido bajo la licencia Apache License 2.0.

Copyright original:

```txt
Copyright (c) 2016 carlosperate
https://github.com/carlosperate/
```


Licensed under the Apache License, Version 2.0.

You may obtain a copy of the License at:

```txt
http://www.apache.org/licenses/LICENSE-2.0
```

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

---

# Reconocimiento del proyecto original

Este repositorio es un fork/modificación de Ardublockly.  
Se conservaron las referencias originales y la licencia Apache 2.0 según sus términos.

---

# Autor

**[Simón Pedro Mc Govern]**

- GitHub: https://github.com/SimonMcGovern
- Proyecto basado en Ardublockly