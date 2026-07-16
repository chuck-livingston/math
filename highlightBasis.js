      var computation;
      var tableBasis = new Array();
      window.addEventListener("load", Init2, false);

      function Init2()
      {
	document.getElementById("b_compute").addEventListener("click", doHighlight, false);

	document.getElementById("resetHighlights").addEventListener("click", doResetHighlights, false);

        for (var i = 0; i < 87; ++i)
	    tableBasis[i] = document.getElementById("K-" + i);
      }


      function doHighlight()
      {
	
        var myvector = getValuesFromPage();
	computation = MatrixTimesVector(TheMatrix, myvector);

	for ( var j = 0; j < 87; ++j )
	{
	  if ( computation[j] != 0 )
	  {
	      if ( (j==13 && computation[13] % 4 == 0) || (j==71 && computation[71] % 4 == 0)  )
	      
	      tableBasis[j].style.backgroundColor = "#33FF00";

	      else if ( 
		       (j==13 && computation[13] % 2 == 0) ||
		       (j==71 && computation[71] % 2 == 0) ||
		       (j==14 && computation[14] % 2 == 0) ||
		       (j==26 && computation[26] % 2 == 0) ||
		       (j==28 && computation[28] % 2 == 0) ||
		       (j==37 && computation[37] % 2 == 0) ||
		       (j==47 && computation[47] % 2 == 0) ||
		       (j==49 && computation[49] % 2 == 0) ||
		       (j==51 && computation[51] % 2 == 0) ||
		       (j==54 && computation[54] % 2 == 0) ||
		       (j==63 && computation[63] % 2 == 0) ||
		       (j==65 && computation[65] % 2 == 0) ||
		       (j==69 && computation[69] % 2 == 0) ||
		       (j==79 && computation[79] % 2 == 0) ||
		       (j==81 && computation[81] % 2 == 0) ||
		       (j==1 && computation[1] % 2 == 0) ||
		       (j==6 && computation[6] % 2 == 0) ||
		       (j==16 && computation[16] % 2 == 0) ||
		       (j==25 && computation[25] % 2 == 0) ||
		       (j==30 && computation[30] % 2 == 0) ||
		       (j==31 && computation[31] % 2 == 0) ||
		       (j==32 && computation[32] % 2 == 0)
              )

	      tableBasis[j].style.backgroundColor = "#99FFFF";
	      
	      else
	      
	      tableBasis[j].style.backgroundColor = "#FDFF47";
	  }
	  else
	  { 
	    tableBasis[j].style.backgroundColor = "#FFFFFF"; 
	  }
	}
		
      }

      function doResetHighlights()
      {
	for ( var k = 0; k < 87; ++k )
	{
	  if ( computation[k] != 0 )
	  {
	    tableBasis[k].style.backgroundColor = "#FFFFFF";
	  }
	}
      }
