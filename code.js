/**
 * These variables hold the information from the NBA Teams dataset
 * The list has the teams image, name, conference, location, arena name, and 
 * number of championship wins
 */
var nbaLogo = getColumn("NBA Teams", "Image");
// This list gets the image of the NBA team 
var nbaTeam = getColumn("NBA Teams", "Team");
// This list gets the name of the NBA team
var nbaConference = getColumn("NBA Teams","Conference");
//This lets gets the conference of the NBA team from the dataset
var nbaLocation = getColumn("NBA Teams", "Location");
//This list gets the location of the NBA team from the datset
var arenaName = getColumn("NBA Teams", "Arena");
//This list gets the arena name of the NBA team from the dataset
var championshipWins = getColumn("NBA Teams", "Championship wins");
//This list gets the number of championship wins of the NBA teams

//This allows the user to see information about the team they input
onEvent("dropdown1", "input", function(){
  nbaInformation();
}
);

/**
 * This function allows the user to click an option from the dropdown, then 
 * move to another screen, and read the information on the next screen.
 */ 
function nbaInformation(color){
  var input = getProperty("dropdown1", "value");
  setScreen("Infoscreen");
    for (var i = 0; i < nbaTeam.length; i++){
      if (input == nbaTeam[i]){
  setProperty("image2", "image", nbaLogo[i]);
  //This sets the logo of the NBA team on image 2 
  setProperty("text_area1", "text", "Team:" + nbaTeam[i]);
  //This sets the team name of the NBA team in the textbox
  setProperty("text_area2", "text", "Conference:" + nbaConference[i]);
  //This sets the conference of the NBA team and puts it in a textbox
  setProperty("text_area3", "text", "Location:" + nbaLocation[i]);
  //This sets the location of the NBA teams and puts it in a textbox
  setProperty("text_area4", "text", "Arena:" + arenaName[i]);
  //This sets the arena name of the NBA team and puts it in a textbox
  setProperty("text_area5", "text", "Championship Wins:" + championshipWins[i]);
  //This sets the number of championship wins and put it in a textbox
  color = setProperty("image2", "border-color", "red");
  //This sets the color of the border of the nba logo to red
  }
}
}

// This allows the user to click a button to go back to the first screen 
onEvent("button1", "click", function() {
  setScreen("screen1");
     });
