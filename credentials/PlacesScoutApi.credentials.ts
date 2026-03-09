import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

export class PlacesScoutApi implements ICredentialType {
	name = 'placesScoutApi';

	displayName = 'Places Scout API';

	icon: Icon = 'file:placesScout.svg';

	documentationUrl = 'https://github.com/org/n8n-nodes-places-scout?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-Goog-Api-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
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
