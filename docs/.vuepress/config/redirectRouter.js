const routerMap = {
	'/uni-id-pages.html': '/uniCloud/uni-id/app.html',
	'/uni-id.html': '/uniCloud/uni-id/summary.html',
	'/unicloud-response-format.html': '/uniCloud/cf-functions.html#resformat',
	'/init#init-unicloud.html': '/uniCloud/concepts/space.html#multi-space',
	'/init#init-db.html': '/uniCloud/hellodb.html#init-db',
};

export default ({ fullPath, path, hash }) => {
	fullPath = decodeURIComponent(fullPath);
	const matchFullPath =
		routerMap[fullPath.replace('?id=', '#').replace('.html', '')];
	if (matchFullPath) {
		return {
			path: matchFullPath,
			replace: true,
		};
	}

	const matchPath = routerMap[path] || routerMap[path.replace('.html', '')];
	if (matchPath) {
		return {
			path: matchPath,
			hash,
			replace: true,
		};
	}

	const routerMapKeys = Object.keys(routerMap);
	let returnPathConfig = null;
	routerMapKeys.forEach(key => {
		if (
			path.indexOf(key) === 0 &&
			routerMap[key].indexOf(key) !== 0 &&
			routerMap[key] !== path
		) {
			return (returnPathConfig = {
				path: path.replace(key, routerMap[key]),
				hash,
				replace: true,
			});
		}
	});
	if (returnPathConfig) return returnPathConfig;
};
