import start, { main } from './src/index';

if (require.main === module) void main(process.argv.slice(2));

export default start;
