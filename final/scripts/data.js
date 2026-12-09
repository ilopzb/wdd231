/** Load local JSON using the Fetch API. Use a local HTTP server, not file://. */
export async function getFoods(){
 try{
  const response=await fetch('data/foods.json');
  if(!response.ok)throw new Error(`Unable to load foods (${response.status})`);
  const foods=await response.json();
  if(!Array.isArray(foods))throw new Error('Unexpected food data format');
  return foods;
 }catch(error){console.error('Food data error:',error);throw error;}
}
