const BASE_URL = "http://localhost:5000/api"

export async function getFacilities() {
  const response = await fetch(`${BASE_URL}/facilities/`)
  return response.json()
}