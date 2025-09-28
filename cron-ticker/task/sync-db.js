let count = 0;
const syncDb = () => {
    count++;
    console.log('Tick cada 5 segundos: ', count);

    return count;
}


module.exports = { syncDb };