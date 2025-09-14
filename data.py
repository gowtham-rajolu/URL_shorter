import requests

def fetch_short_urls():
    url = "http://localhost:3000/api/shorturl"
    
    try:
        # Send GET request
        response = requests.get(url)
        response.raise_for_status()  # Raise error if request fails
        
        # Parse JSON response
        data = response.json()
        
        print("\n--- Shortened URLs ---\n")
        for item in data:
            print(f"ID: {item['_id']}")
            print(f"Original URL: {item['url']}")
            print(f"Short Code: {item['short']}")
            print("-" * 40)
    
    except requests.exceptions.RequestException as e:
        print(f"Error fetching data: {e}")

if __name__ == "__main__":
    fetch_short_urls()
