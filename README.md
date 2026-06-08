# Pokedex Application

## Overview

This project is a React-based Pokedex application that fetches Pokémon data from the PokeAPI and displays Pokémon details including name, image, types, and abilities.

## Features

- Fetches first 20 Pokémon from PokeAPI
- Displays Pokémon details on click
- Loading and error handling
- Custom CSS styling
- Dockerized deployment
- HTTPS support using a self-signed SSL certificate
- Nginx reverse proxy configuration

## Technologies Used

- React
- Vite
- Docker
- Nginx
- OpenSSL
- PokeAPI

## Build Instructions

bash npm install npm run build 

## Docker Build

bash docker build -f Dockerfile.ssl -t pokedex-ssl:v5 . 

## Run Container

bash docker run -d \   --name pokedex-ssl \   -p 8080:80 \   -p 8443:443 \   pokedex-ssl:v5 

## HTTPS Access

Open:

text https://<server-ip>:8443 

