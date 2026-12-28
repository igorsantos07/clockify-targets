import axios from 'axios'
import { _store, get } from '$data/_store.js'

const API = axios.create({
	baseURL: 'https://api.clockify.me/api/v1/'
})

API.interceptors.request.use(config => {
	if (!navigator.onLine) {
		//TODO deal with this
		throw new axios.Cancel('offline')
	}

	// The login form checks a new key before replacing the saved one.
	const key = config.headers.get('X-Api-Key') ?? get(_store.API_KEY)
	if (!key) {
		throw new Error('API key not present')
	}
	config.headers['X-Api-Key'] = key

	_store.loading.set(true)
	return config
})

API.interceptors.response.use(
	data => {
		_store.loading.set(false)
		return data
	},
	e => {
		_store.loading.set(false)
		throw e
	}
)

export default API
