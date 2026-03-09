"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlacesScoutApi = void 0;
class PlacesScoutApi {
    constructor() {
        this.name = 'placesScoutApi';
        this.displayName = 'Places Scout API';
        this.icon = 'file:placesScout.svg';
        this.documentationUrl = 'https://github.com/org/n8n-nodes-places-scout?tab=readme-ov-file#credentials';
        this.properties = [
            {
                displayName: 'API Key',
                name: 'apiKey',
                type: 'string',
                typeOptions: { password: true },
                required: true,
                default: '',
            },
        ];
        this.authenticate = {
            type: 'generic',
            properties: {
                headers: {
                    'X-Goog-Api-Key': '={{$credentials.apiKey}}',
                },
            },
        };
        this.test = {
            request: {
                baseURL: 'https://places.googleapis.com',
                url: '/v1/places:searchText',
                method: 'POST',
                headers: {
                    'X-Goog-FieldMask': 'places.displayName',
                },
                body: {
                    textQuery: 'Vancouver',
                },
            },
        };
    }
}
exports.PlacesScoutApi = PlacesScoutApi;
//# sourceMappingURL=PlacesScoutApi.credentials.js.map