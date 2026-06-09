import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { infoDescription } from './resources/info';

export class O2CzMobility implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'O2 Cz Mobility',
		name: 'N8nDevO2CzMobility',
		icon: { light: 'file:./o2-cz-mobility.png', dark: 'file:./o2-cz-mobility.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Transit API can be used to obtain time-aggregated data representing moving the people between various spatial points within the Czech Republic. Having A - \'from\' and B - \'to\' points, the API can re..',
		defaults: { name: 'O2 Cz Mobility' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevO2CzMobilityApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Info",
					"value": "Info",
					"description": ""
				}
			],
			"default": ""
		},
		...infoDescription
		],
	};
}
