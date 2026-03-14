import type { Photo } from "../types/photo"

// Define the type of action that will be used in the reducer
// An action is an object that has a type property and a payload property
type Action =
  | { type: "TOGGLE_FAVOURITE"; payload: Photo }

// Define the favouritesReducer function
// This function takes in the current state and an action
// It returns the new state based on the action
export const favouritesReducer = (
  state: Photo[],
  action: Action
): Photo[] => {

  // Check the type of action
  switch (action.type) {

    // If the type of action is "TOGGLE_FAVOURITE"
    case "TOGGLE_FAVOURITE":

      // Check if the photo with the same id as the action's payload already exists in the state
      const exists = state.find(
        // Iterate over the state array
        photo => photo.id === action.payload.id
      )

      // If the photo already exists in the state, remove it from the state
      if (exists) {
        return state.filter(
          // Iterate over the state array
          photo => photo.id !== action.payload.id
        )
      }

      // If the photo does not already exist in the state, add it to the state
      return [...state, action.payload]

    // If the action's type is not "TOGGLE_FAVOURITE", return the current state
    default:
      return state
  }
}
