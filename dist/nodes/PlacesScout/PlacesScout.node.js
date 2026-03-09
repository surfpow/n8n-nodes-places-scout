"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlacesScout = void 0;
const n8n_workflow_1 = require("n8n-workflow");
class PlacesScout {
    constructor() {
        this.description = {
            displayName: 'Places Scout',
            name: 'placesScout',
            icon: 'file:placesScout.svg',
            group: ['transform'],
            version: 1,
            subtitle: 'Text Search',
            description: 'Search for places using the Google Places API',
            defaults: {
                name: 'Places Scout',
            },
            usableAsTool: true,
            inputs: [n8n_workflow_1.NodeConnectionTypes.Main],
            outputs: [n8n_workflow_1.NodeConnectionTypes.Main],
            credentials: [{ name: 'placesScoutApi', required: true }],
            properties: [
                {
                    displayName: 'Text Query',
                    name: 'textQuery',
                    type: 'string',
                    required: true,
                    default: '',
                    placeholder: 'restaurants in Vancouver',
                    description: 'The text string on which to search',
                },
                {
                    displayName: 'Field Mask',
                    name: 'fieldMask',
                    type: 'string',
                    required: true,
                    default: 'places.displayName,places.formattedAddress,places.id',
                    description: 'Comma-separated response fields to request from Google Places',
                },
            ],
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        for (let i = 0; i < items.length; i++) {
            try {
                const textQuery = this.getNodeParameter('textQuery', i);
                const fieldMask = this.getNodeParameter('fieldMask', i);
                const response = await this.helpers.httpRequestWithAuthentication.call(this, 'placesScoutApi', {
                    method: 'POST',
                    url: 'https://places.googleapis.com/v1/places:searchText',
                    headers: {
                        'X-Goog-FieldMask': fieldMask,
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: {
                        textQuery,
                    },
                    json: true,
                });
                const places = Array.isArray(response.places)
                    ? response.places
                    : [];
                if (places.length === 0) {
                    returnData.push({
                        json: {
                            places: [],
                            total: 0,
                        },
                    });
                    continue;
                }
                for (const place of places) {
                    returnData.push({
                        json: place,
                    });
                }
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({
                        json: {
                            error: error.message,
                        },
                    });
                    continue;
                }
                throw new n8n_workflow_1.NodeOperationError(this.getNode(), error, {
                    itemIndex: i,
                });
            }
        }
        return [returnData];
    }
}
exports.PlacesScout = PlacesScout;
//# sourceMappingURL=PlacesScout.node.js.map