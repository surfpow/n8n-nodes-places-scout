import {
	NodeConnectionTypes,
	NodeOperationError,
	type IDataObject,
	type IExecuteFunctions,
	type INodeExecutionData,
	type INodeType,
	type INodeTypeDescription,
} from 'n8n-workflow';

export class PlacesScout implements INodeType {
	description: INodeTypeDescription = {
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
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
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

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const textQuery = this.getNodeParameter('textQuery', i) as string;
				const fieldMask = this.getNodeParameter('fieldMask', i) as string;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'placesScoutApi',
					{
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
					},
				);

				const places = Array.isArray((response as IDataObject).places)
					? ((response as IDataObject).places as IDataObject[])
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
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: (error as Error).message,
						},
					});
					continue;
				}

				throw new NodeOperationError(this.getNode(), error as Error, {
					itemIndex: i,
				});
			}
		}

		return [returnData];
	}
}
