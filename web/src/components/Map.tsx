'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { GoogleMap, LoadScript, Marker, DirectionsService, DirectionsRenderer } from '@react-google-maps/api'

type Place = {
  id: string
  name: string
  description: string
  lat: number
  lng: number
  category: 'course' | 'store'
}

const containerStyle = {
  width: '100%',
  height: '600px'
}

const defaultCenter = {
  lat: 60.0,
  lng: 15.0
}

export default function Map({ startAddress, endAddress, places, onDirectionsChange, calculateRoute }: { startAddress: string; endAddress: string; places: Place[]; onDirectionsChange?: (directions: google.maps.DirectionsResult | null) => void; calculateRoute: boolean }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY'
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null)
  const [center, setCenter] = useState(defaultCenter)
  const mapRef = useRef<google.maps.Map | null>(null)

  const handleMapLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map
    if (places.length > 0) {
      const initialCenter = { lat: places[0].lat, lng: places[0].lng }
      setCenter(initialCenter)
      map.setCenter(initialCenter)
    }
  }, [places])

  const fitMapToMarkers = useCallback((map: google.maps.Map | null, directionsResult: google.maps.DirectionsResult | null) => {
    if (!map || typeof window === 'undefined' || !window.google) return
    const bounds = new window.google.maps.LatLngBounds()

    if (directionsResult) {
      directionsResult.routes[0]?.overview_path.forEach((point) => {
        bounds.extend(point)
      })
    }

    places.forEach((place) => {
      bounds.extend(new window.google.maps.LatLng(place.lat, place.lng))
    })

    if (!bounds.isEmpty()) {
      map.fitBounds(bounds)
    }
  }, [places])

  const directionsCallback = useCallback((response: google.maps.DirectionsResult | null, status?: google.maps.DirectionsStatus) => {
    console.log('Directions response:', response, 'Status:', status)
    if (status === google.maps.DirectionsStatus.OK && response !== null) {
      setDirections(response)
      onDirectionsChange?.(response)
      // Schedule fitMapToMarkers after state update
      setTimeout(() => {
        if (mapRef.current) {
          fitMapToMarkers(mapRef.current, response)
        }
      }, 100)
    } else {
      console.error('Directions request failed:', status)
      if (status !== undefined) {
        alert(`Kunde inte beräkna rutt: ${status}`)
      }
      setDirections(null)
      onDirectionsChange?.(null)
    }
  }, [fitMapToMarkers, onDirectionsChange])

  if (apiKey === 'YOUR_API_KEY') {
    return (
      <div className="flex items-center justify-center h-full bg-gray-200 rounded">
        <p className="text-gray-600">Google Maps API-nyckel krävs för att visa kartan. Lägg till NEXT_PUBLIC_GOOGLE_MAPS_API_KEY i .env.local</p>
      </div>
    )
  }

  return (
    <LoadScript googleMapsApiKey={apiKey} libraries={['geometry', 'places']}>
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={5} onLoad={handleMapLoad}>
        {calculateRoute && startAddress && endAddress && (
          <DirectionsService
            key={`${startAddress}-${endAddress}-${calculateRoute}`}
            options={{
              destination: endAddress,
              origin: startAddress,
              travelMode: google.maps.TravelMode.DRIVING,
            }}
            callback={directionsCallback}
          />
        )}
        {directions && <DirectionsRenderer directions={directions} />}
        {places.map((place) => (
          <Marker
            key={place.id}
            position={{ lat: place.lat, lng: place.lng }}
            title={`${place.name} (${place.category === 'course' ? 'Golfbana' : 'Golfbutik'})`}
          />
        ))}
      </GoogleMap>
    </LoadScript>
  )
}