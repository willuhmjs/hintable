import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	ADMIN_LOGIN: {
		public: false,
		description: 'Admin credentials in "username:password" form'
	},
	JWT_SECRET: {
		public: false,
		description: 'Secret used to sign admin session JWTs'
	}
});
