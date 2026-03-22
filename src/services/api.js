const metalData = {
  gold: {
    name: 'Gold',
    price: 6200,
    open: 6100,
    close: 6150,
  },
  silver: {
    name: 'Silver',
    price: 75,
    open: 72,
    close: 73,
  },
  platinum: {
    name: 'Platinum',
    price: 2500,
    open: 2400,
    close: 2450,
  },
  palladium: {
    name: 'Palladium',
    price: 3000,
    open: 2900,
    close: 2950,
  },
};

export const fetchMetalPrice = async (metal) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = metalData[metal];

      if (!data) {
        reject(new Error('Error fetching data'));
        return;
      }

      resolve({
        ...data,
        timestamp: new Date().toLocaleTimeString(),
      });
    }, 1000);
  });
};
