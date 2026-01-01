jQuery(document).ready(function( jQuery ) {
	
	
	//portfolio filter script
	var $itemsHolder = jQuery('ul.thumbnails');
	var $itemsClone = $itemsHolder.clone(); 
	var $filterClass = "";
	jQuery('ul.filter li').click(function(e) {
		e.preventDefault();
		$filterClass = jQuery(this).attr('data-value');
		if($filterClass == '2015'){ 
			$itemsHolder.find('li').fadeOut();
			$itemsHolder.find('li[data-type='+ $filterClass +']').fadeIn();
		}else if($filterClass == '2014') {
			$itemsHolder.find('li').fadeOut();
			$itemsHolder.find('li[data-type='+ $filterClass +']').fadeIn();
		}
		else if($filterClass == '2013') {
			$itemsHolder.find('li').fadeOut();
			$itemsHolder.find('li[data-type='+ $filterClass +']').fadeIn();
		}
		else if($filterClass == '2012') {
			$itemsHolder.find('li').fadeOut();
			$itemsHolder.find('li[data-type='+ $filterClass +']').fadeIn();
		}
		else if($filterClass == '2011') {
			$itemsHolder.find('li').fadeOut();
			$itemsHolder.find('li[data-type='+ $filterClass +']').fadeIn();
		}
		else if($filterClass == '2010') {
			$itemsHolder.find('li').fadeOut();
			$itemsHolder.find('li[data-type='+ $filterClass +']').fadeIn();
		}
		else if($filterClass == '2009') {
			$itemsHolder.find('li').fadeOut();
			$itemsHolder.find('li[data-type='+ $filterClass +']').fadeIn();
		}
		else if($filterClass == '2008') {
			$itemsHolder.find('li').fadeOut();
			$itemsHolder.find('li[data-type='+ $filterClass +']').fadeIn();
		}
		else if($filterClass == '2007') {
			$itemsHolder.find('li').fadeOut();
			$itemsHolder.find('li[data-type='+ $filterClass +']').fadeIn();
		}
		
	});
});

$(function() {
	
	//gallery plugin script
	var foo = $('.gallery12');
	foo.poptrox({
		usePopupCaption: true
	});
});


