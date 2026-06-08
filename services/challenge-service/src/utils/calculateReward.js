const calculateReward = (difficulty)=>{

     if (!difficulty) {

    throw new Error(
      'Challenge difficulty missing'
    );

  }

switch (difficulty.toLowerCase()) {
    case 'easy':
       return {
        xp:50,
        coins:10
       } 
        case 'medium':
       return {
        xp:100,
        coins:25
       } 
        case 'hard':
       return {
        xp:200,
        coins:50
       } 

    default:
        return {
        xp:0,
        coins:0
       } 
}
}

module.exports = calculateReward