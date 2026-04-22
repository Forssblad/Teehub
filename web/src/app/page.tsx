'use client'

import { useMemo, useState, useEffect, useRef } from 'react'
import Map from '@/components/Map'

type Place = {
  id: string
  name: string
  description: string
  lat: number
  lng: number
  category: 'course' | 'store'
}

const places: Place[] = [
  {
    id: '1',
    name: 'Bro Hof Slott Golf Club',
    description: 'Championshipbana nära Stockholm',
    lat: 59.4138,
    lng: 17.6565,
    category: 'course',
  },
  {
    id: '2',
    name: 'Ullna Golf Club',
    description: 'Exklusiv golfbana norr om Stockholm',
    lat: 59.4932,
    lng: 18.1102,
    category: 'course',
  },
  {
    id: '3',
    name: 'Barsebäck Golf & Country Club',
    description: 'Vacker bana i södra Skåne',
    lat: 55.7807,
    lng: 12.9375,
    category: 'course',
  },
  {
    id: '4',
    name: 'Halmstad Golf Club',
    description: 'Historisk svensk golfklubb vid västkusten',
    lat: 56.6647,
    lng: 12.8623,
    category: 'course',
  },
  {
    id: '5',
    name: 'Vasatorp Golfklubb',
    description: 'Stort golfcenter i Helsingborgsområdet',
    lat: 56.0741,
    lng: 12.8209,
    category: 'course',
  },
  {
    id: '6',
    name: 'Österåkers Golfklubb',
    description: 'Populär bana nära Stockholm',
    lat: 59.4953,
    lng: 18.3646,
    category: 'course',
  },
  {
    id: '7',
    name: 'PGA National Sweden',
    description: 'Modern parkbana utanför Malmö',
    lat: 55.5016,
    lng: 13.1954,
    category: 'course',
  },
  {
    id: '8',
    name: 'Falsterbo Golfklubb',
    description: 'Kustbana med havsutsikt',
    lat: 55.3837,
    lng: 12.8280,
    category: 'course',
  },
  {
    id: '9',
    name: 'Arlandastad Golf',
    description: 'Stora träningsområden nära Arlanda',
    lat: 59.4877,
    lng: 17.9276,
    category: 'course',
  },
  {
    id: '10',
    name: 'Bro-Bålsta Golfklubb',
    description: 'Bana i gränslandet mellan Stockholm och Uppsala',
    lat: 59.5342,
    lng: 17.5977,
    category: 'course',
  },
  {
    id: '11',
    name: 'Landeryds Golfklubb',
    description: 'Klassisk bana i Småland',
    lat: 57.8705,
    lng: 14.0945,
    category: 'course',
  },
  {
    id: '12',
    name: 'Göteborgs Golfklubb',
    description: 'Växande golfklubb i västra Sverige',
    lat: 57.7364,
    lng: 12.1669,
    category: 'course',
  },
  {
    id: '13',
    name: 'Lidingö Golfklubb',
    description: 'Skogs- och parkbana öster om Stockholm',
    lat: 59.3570,
    lng: 18.1731,
    category: 'course',
  },
  {
    id: '14',
    name: 'Jönköping Golf Club',
    description: 'Populär bana i södra Sverige',
    lat: 57.7527,
    lng: 14.2610,
    category: 'course',
  },
  {
    id: '15',
    name: 'Söderåsen Golfklubb',
    description: 'Skön skånsk landskapsgolf',
    lat: 56.0692,
    lng: 13.0208,
    category: 'course',
  },
  {
    id: '16',
    name: 'Kungsängen Golf Club',
    description: 'Park- och skogsbana väster om Stockholm',
    lat: 59.4621,
    lng: 17.7108,
    category: 'course',
  },
  {
    id: '17',
    name: 'Vilhelmina Golfklubb',
    description: 'Nordlig golfupplevelse i Västerbotten',
    lat: 64.6232,
    lng: 17.2948,
    category: 'course',
  },
  {
    id: '18',
    name: 'Sotenäs Golfklubb',
    description: 'Vacker kustbana i Bohuslän',
    lat: 58.5367,
    lng: 11.3652,
    category: 'course',
  },
  {
    id: '19',
    name: 'Båstad Golfklubb',
    description: 'Känd golfdestination på Bjärehalvön',
    lat: 56.4314,
    lng: 12.8543,
    category: 'course',
  },
  {
    id: '20',
    name: 'Hisingens Golfklubb',
    description: 'Golfklubb i Göteborgsområdet',
    lat: 57.7431,
    lng: 11.8388,
    category: 'course',
  },
  {
    id: '101',
    name: 'GolfStore Sverige AB',
    description: 'Golfbutikskedja med online och fysiska butiker',
    lat: 59.3326,
    lng: 18.0649,
    category: 'store',
  },
  {
    id: '102',
    name: 'Swingyard Golfshop',
    description: 'Golfbutik i Stockholm med klubbor och kläder',
    lat: 59.3325,
    lng: 18.0827,
    category: 'store',
  },
  {
    id: '103',
    name: 'Golfstore Göteborg',
    description: 'Golfbutik i västra Sverige',
    lat: 57.7089,
    lng: 11.9746,
    category: 'store',
  },
  {
    id: '104',
    name: 'Golfstore Malmö',
    description: 'Stort utbud nära Skåne',
    lat: 55.6050,
    lng: 13.0038,
    category: 'store',
  },
  {
    id: '105',
    name: 'Golfbutiken Uppsala',
    description: 'Golfbutik för klubbor och träningstillbehör',
    lat: 59.8586,
    lng: 17.6389,
    category: 'store',
  },
  {
    id: '106',
    name: 'Swing & Co',
    description: 'Specialiserad golfbutik i Växjö',
    lat: 56.8790,
    lng: 14.8057,
    category: 'store',
  },
  {
    id: '107',
    name: 'Golfklubben i Linköping',
    description: 'Golfbutik och klubbservice i Östergötland',
    lat: 58.4108,
    lng: 15.6214,
    category: 'store',
  },
  {
    id: '108',
    name: 'Kungsbron Golfshop',
    description: 'Golfshop i centrala Stockholm',
    lat: 59.3293,
    lng: 18.0686,
    category: 'store',
  },
]

function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371 // Radius of the Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

export default function Home() {
  const [startAddress, setStartAddress] = useState('')
  const [endAddress, setEndAddress] = useState('')
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null)
  const [routeCalculated, setRouteCalculated] = useState(false)
  const [startSuggestions, setStartSuggestions] = useState<google.maps.places.AutocompletePrediction[]>([])
  const [endSuggestions, setEndSuggestions] = useState<google.maps.places.AutocompletePrediction[]>([])
  const [showStartSuggestions, setShowStartSuggestions] = useState(false)
  const [showEndSuggestions, setShowEndSuggestions] = useState(false)
  const [startSelectedIndex, setStartSelectedIndex] = useState(-1)
  const [endSelectedIndex, setEndSelectedIndex] = useState(-1)
  const autocompleteService = useRef<google.maps.places.AutocompleteService | null>(null)

  const getAutocompleteService = () => {
    if (typeof window === 'undefined' || !window.google || !window.google.maps || !window.google.maps.places) {
      return null
    }

    if (!autocompleteService.current) {
      autocompleteService.current = new window.google.maps.places.AutocompleteService()
    }

    return autocompleteService.current
  }

  useEffect(() => {
    // Test if Google Maps is loaded and test API key
    const checkGoogleMaps = () => {
      if (typeof window !== 'undefined' && window.google && window.google.maps) {
        console.log('Google Maps loaded successfully')
        if (window.google.maps.places) {
          console.log('Places library available')

          // Test API key with a simple request
          const testService = new window.google.maps.places.PlacesService(document.createElement('div'))
          const testRequest = {
            query: 'Stockholm',
            fields: ['name', 'formatted_address']
          }

          testService.findPlaceFromQuery(testRequest, (results, status) => {
            console.log('API Key test - Status:', status)
            if (status === window.google.maps.places.PlacesServiceStatus.OK) {
              console.log('API Key works! Found:', results?.[0]?.name)
            } else if (status === window.google.maps.places.PlacesServiceStatus.REQUEST_DENIED) {
              console.error('API Key REQUEST_DENIED - Check restrictions and enabled APIs')
            } else {
              console.log('API Key test result:', status)
            }
          })
        } else {
          console.log('Places library NOT available')
        }
      } else {
        console.log('Google Maps not loaded yet')
      }
    }

    // Wait a bit for libraries to load
    setTimeout(checkGoogleMaps, 3000)
  }, [])

  const getPlacePredictions = (input: string, callback: (predictions: google.maps.places.AutocompletePrediction[]) => void) => {
    console.log('getPlacePredictions called with:', input)
    const service = getAutocompleteService()
    console.log('Autocomplete service:', service ? 'available' : 'not available')
    if (!service || !input.trim()) {
      console.log('Service not available or empty input')
      callback([])
      return
    }

    console.log('Calling getPlacePredictions...')
    service.getPlacePredictions(
      {
        input,
        componentRestrictions: { country: ['se', 'no', 'dk', 'fi'] }, // Scandinavia and Finland
        types: ['geocode', 'establishment'],
      },
      (predictions, status) => {
        console.log('Places API response - status:', status, 'predictions:', predictions?.length || 0)
        if (status === window.google.maps.places.PlacesServiceStatus.OK && predictions) {
          callback(predictions)
        } else {
          console.log('Places API error:', status)
          callback([])
        }
      }
    )
  }

  const handleStartAddressChange = (value: string) => {
    console.log('Start address change:', value)
    setStartAddress(value)
    if (value.length > 2) {
      console.log('Getting predictions for start:', value)
      getPlacePredictions(value, (predictions) => {
        console.log('Start predictions received:', predictions.length)
        setStartSuggestions(predictions)
        setShowStartSuggestions(true)
      })
    } else {
      setStartSuggestions([])
      setShowStartSuggestions(false)
    }
  }

  const handleEndAddressChange = (value: string) => {
    console.log('End address change:', value)
    setEndAddress(value)
    if (value.length > 2) {
      console.log('Getting predictions for end:', value)
      getPlacePredictions(value, (predictions) => {
        console.log('End predictions received:', predictions.length)
        setEndSuggestions(predictions)
        setShowEndSuggestions(true)
      })
    } else {
      setEndSuggestions([])
      setShowEndSuggestions(false)
    }
  }

  const selectStartSuggestion = (prediction: google.maps.places.AutocompletePrediction) => {
    setStartAddress(prediction.description)
    setStartSuggestions([])
    setShowStartSuggestions(false)
  }

  const handleStartKeyDown = (e: React.KeyboardEvent) => {
    if (!showStartSuggestions || startSuggestions.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setStartSelectedIndex(prev => Math.min(prev + 1, startSuggestions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setStartSelectedIndex(prev => Math.max(prev - 1, -1))
    } else if (e.key === 'Enter' && startSelectedIndex >= 0) {
      e.preventDefault()
      selectStartSuggestion(startSuggestions[startSelectedIndex])
    } else if (e.key === 'Escape') {
      setShowStartSuggestions(false)
      setStartSelectedIndex(-1)
    }
  }

  const handleEndKeyDown = (e: React.KeyboardEvent) => {
    if (!showEndSuggestions || endSuggestions.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setEndSelectedIndex(prev => Math.min(prev + 1, endSuggestions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setEndSelectedIndex(prev => Math.max(prev - 1, -1))
    } else if (e.key === 'Enter' && endSelectedIndex >= 0) {
      e.preventDefault()
      selectEndSuggestion(endSuggestions[endSelectedIndex])
    } else if (e.key === 'Escape') {
      setShowEndSuggestions(false)
      setEndSelectedIndex(-1)
    }
  }

  const placesAlongRoute = useMemo(() => {
    if (!directions) return places

    // Simple filtering: places within 50km of the route
    const routePoints = directions.routes[0]?.overview_path || []
    return places.filter((place) => {
      for (const point of routePoints) {
        const distance = calculateDistance(place.lat, place.lng, point.lat(), point.lng())
        if (distance < 50) { // 50km
          return true
        }
      }
      return false
    })
  }, [directions])

  const handleDirectionsChange = (newDirections: google.maps.DirectionsResult | null) => {
    console.log('Directions changed:', newDirections)
    setDirections(newDirections)
  }

  const handlePlanTrip = () => {
    if (!startAddress.trim() || !endAddress.trim()) {
      alert('Vänligen ange både start- och slutadress')
      return
    }
    console.log('Planning trip from:', startAddress, 'to:', endAddress)
    setRouteCalculated(true)
  }

  useEffect(() => {
    setDirections(null)
    setRouteCalculated(false)
  }, [startAddress, endAddress])

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-green-600 text-white p-4">
        <h1 className="text-3xl font-bold text-center">Golfresan</h1>
        <p className="text-center">Planera din resa och hitta golfbanor längs vägen</p>
      </header>

      <div className="container mx-auto p-4">
        <div className="mb-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <div className="flex flex-col space-y-2 relative">
              <label htmlFor="start" className="text-sm font-medium">Från:</label>
              <input
                id="start"
                type="text"
                value={startAddress}
                onChange={(e) => handleStartAddressChange(e.target.value)}
                onKeyDown={handleStartKeyDown}
                onFocus={() => startSuggestions.length > 0 && setShowStartSuggestions(true)}
                onBlur={() => setTimeout(() => {
                  setShowStartSuggestions(false)
                  setStartSelectedIndex(-1)
                }, 200)}
                placeholder="Ange startadress"
                className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {showStartSuggestions && startSuggestions.length > 0 && (
                <ul className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-b shadow-lg z-10 max-h-48 overflow-y-auto">
                  {startSuggestions.map((prediction) => (
                    <li
                      key={prediction.place_id}
                      onClick={() => selectStartSuggestion(prediction)}
                      className="p-3 hover:bg-gray-100 cursor-pointer border-b border-gray-200 last:border-b-0"
                    >
                      {prediction.description}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex flex-col space-y-2 relative">
              <label htmlFor="end" className="text-sm font-medium">Till:</label>
              <input
                id="end"
                type="text"
                value={endAddress}
                onChange={(e) => handleEndAddressChange(e.target.value)}
                onKeyDown={handleEndKeyDown}
                onFocus={() => endSuggestions.length > 0 && setShowEndSuggestions(true)}
                onBlur={() => setTimeout(() => {
                  setShowEndSuggestions(false)
                  setEndSelectedIndex(-1)
                }, 200)}
                placeholder="Ange slutadress"
                className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {showEndSuggestions && endSuggestions.length > 0 && (
                <ul className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-b shadow-lg z-10 max-h-48 overflow-y-auto">
                  {endSuggestions.map((prediction) => (
                    <li
                      key={prediction.place_id}
                      onClick={() => selectEndSuggestion(prediction)}
                      className="p-3 hover:bg-gray-100 cursor-pointer border-b border-gray-200 last:border-b-0"
                    >
                      {prediction.description}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button
              type="button"
              onClick={handlePlanTrip}
              className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 disabled:opacity-50"
              disabled={!startAddress.trim() || !endAddress.trim()}
            >
              Planera resa
            </button>
            {routeCalculated && !directions && (
              <p className="text-sm text-gray-600 mt-2">
                Beräknar rutt... Kontrollera att Directions API är aktiverat i Google Cloud Console.
              </p>
            )}
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <h2 className="text-xl font-semibold mb-3">Golfplatser längs vägen ({placesAlongRoute.length})</h2>
            {placesAlongRoute.length === 0 ? (
              <p className="text-gray-600">Inga platser hittades längs rutten.</p>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">Golfbanor ({placesAlongRoute.filter(p => p.category === 'course').length})</h3>
                  <ul className="space-y-2 mt-2">
                    {placesAlongRoute.filter(p => p.category === 'course').map((place) => (
                      <li key={place.id} className="rounded-lg border border-gray-200 p-3 bg-green-50">
                        <h4 className="font-semibold">{place.name}</h4>
                        <p className="text-sm text-gray-600">{place.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Golfbutiker ({placesAlongRoute.filter(p => p.category === 'store').length})</h3>
                  <ul className="space-y-2 mt-2">
                    {placesAlongRoute.filter(p => p.category === 'store').map((place) => (
                      <li key={place.id} className="rounded-lg border border-gray-200 p-3 bg-blue-50">
                        <h4 className="font-semibold">{place.name}</h4>
                        <p className="text-sm text-gray-600">{place.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-4">
          <Map startAddress={startAddress} endAddress={endAddress} places={placesAlongRoute} onDirectionsChange={handleDirectionsChange} calculateRoute={routeCalculated} />
        </div>
      </div>
    </main>
  )
}