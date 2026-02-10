export class coordZipCity {
	static zipInfo(zip) {
		if (!zipMap.has(zip)) {
			console.warn("US 5-digit ZIP code '" + zip + "' not found.");
			return;
		}
		
		const info = zipMap.get(zip.toString());
		const cityI = info[0];
		
		return {
			city: cityI.substring(0, cityI.indexOf(',')),
			state: cityI.substring(cityI.indexOf(',') + 1),
			lat: info[1],
			lon: info[2]
		};
	}

	static zipCity(zip) {
		const info = coordZipCity.zipInfo(zip);
		return (!!info) ? info.city : null;
	}
	
	static zipState(zip) {
		const info = coordZipCity.zipInfo(zip);
		return (!!info) ? info.state : null;
	}
	
	static zipCityState(zip) {
		const info = coordZipCity.zipInfo(zip);
		return (!!info) ? info.city + ", " + info.state : null;
	}

	static zipCoordinates(zip) {
		const info = coordZipCity.zipInfo(zip);
		
		return (!!info) ? {
			lat: info.lat,
			lon: info.lon
		} : null;
	}

	static cityInfo(city, state) {
		state = state.toUpperCase();
		
		if (state.length != 2) {
			if (stateAbbreviation.has(state))
				state = stateAbbreviation[state];
			
			else {
				console.warn("State '" + state + "'is not a valid US state (not case sensitive - check spelling).");
				return;
			}
		}
		
		city = city.toUpperCase() + ',' + state;
		
		if (!cityMap.has(city)) {
			console.warn("US city '" + city + "' not found (not case sensitive - check spelling).");
			return;
		}
		
		const info = cityMap.get(city);
		return {
			zip: info[0],
			lat: info[1],
			lon: info[2]
		};
	}

	static cityZip(city) {
		const info = coordZipCity.cityInfo(city)
		return (!!info) ? info.zip : null;
	}

	static cityCoordinates(city) {
		const info = coordZipCity.cityInfo(city);
		
		return (!!info) ? {
			lat: info.lat,
			lon: info.lon
		} : null
	}
}

let zips, cities, lat, lon, zipLatLon, cityMap, cityLatLon, zipMap;

export async function init(bin) {
	const zip_city_coords = new TextDecoder().decode(bin).split('\n');
	
	zips = zip_city_coords[0].split('\t');
	cities = zip_city_coords[1].split('\t');
	lat = zip_city_coords[2].split('\t').map(Number);
	lon = zip_city_coords[3].split('\t').map(Number);

	let origin;
	let indexes = [];

	for (let i = 0; i < zips.length; i++) {
		let zip = zips[i];
		
		if (zip.slice(-3) === '999' || zip === '0') {
			origin = [lat[i], lon[i]];
			indexes.push(i);
		}
		
		else {
			lat[i] += origin[0];
			lon[i] += origin[1];
		}
	}

	zips = zips.filter((zip, index) => {
		return !indexes.includes(index);
	});

	cities = cities.filter((zip, index) => {
		return !indexes.includes(index);
	});

	lat = lat.filter((zip, index) => {
		return !indexes.includes(index);
	});

	lon = lon.filter((zip, index) => {
		return !indexes.includes(index);
	});

	zipLatLon = zips.filter((zip, index) => {
						return (!!cities[index]);
					}).map((element, index) => {
						return [element, lat[index], lon[index]];
	});

	cityMap = new Map(cities.filter(city => !!city)
							.map((key, index) => [key, zipLatLon[index]]));

	let citerator = "";

	for (let i = 0; i < cities.length; i++) {
		if (cities[i])
			citerator = cities[i];
		
		else
			cities[i] = citerator;
	}

	cityLatLon = cities.map((element, index) => {
		return [element, lat[index], lon[index]];
	});

	zipMap = new Map(zips.map((key, index) => [key, cityLatLon[index]]));
}

const stateAbbreviation = new Map([
	["ALABAMA", "AL"],
	["KENTUCKY", "KY"],
	["OHIO", "OH"],
	["ALASKA", "AK"],
	["LOUISIANA", "LA"],
	["OKLAHOMA", "OK"],
	["ARIZONA", "AZ"],
	["MAINE", "ME"],
	["OREGON", "OR"],
	["ARKANSAS", "AR"],
	["MARYLAND", "MD"],
	["PENNSYLVANIA", "PA"],
	["AMERICAN SAMOA", "AS"],
	["MASSACHUSETTS", "MA"],
	["PUERTO RICO", "PR"],
	["CALIFORNIA", "CA"],
	["MICHIGAN", "MI"],
	["RHODE ISLAND", "RI"],
	["COLORADO", "CO"],
	["MINNESOTA", "MN"],
	["SOUTH CAROLINA", "SC"],
	["CONNECTICUT", "CT"],
	["MISSISSIPPI", "MS"],
	["SOUTH DAKOTA", "SD"],
	["DELAWARE", "DE"],
	["MISSOURI", "MO"],
	["TENNESSEE", "TN"],
	["DISTRICT OF COLUMBIA", "DC"],
	["MONTANA", "MT"],
	["TEXAS", "TX"],
	["FLORIDA", "FL"],
	["NEBRASKA", "NE"],
	["TRUST TERRITORIES", "TT"],
	["GEORGIA", "GA"],
	["NEVADA", "NV"],
	["UTAH", "UT"],
	["GUAM", "GU"],
	["NEW HAMPSHIRE", "NH"],
	["VERMONT", "VT"],
	["HAWAII", "HI"],
	["NEW JERSEY", "NJ"],
	["VIRGINIA", "VA"],
	["IDAHO", "ID"],
	["NEW MEXICO", "NM"],
	["VIRGIN ISLANDS", "VI"],
	["ILLINOIS", "IL"],
	["NEW YORK", "NY"],
	["WASHINGTON", "WA"],
	["INDIANA", "IN"],
	["NORTH CAROLINA", "NC"],
	["WEST VIRGINIA", "WV"],
	["IOWA", "IA"],
	["NORTH DAKOTA", "ND"],
	["WISCONSIN", "WI"],
	["KANSAS", "KS"],
	["NORTHERN MARIANA ISLANDS", "MP"],
	["WYOMING", "WY"]
]);