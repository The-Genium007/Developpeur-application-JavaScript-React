import { useLoaderData } from 'react-router-dom';
import '../styles/pages/_single.scss';
import Tag from '../components/Tag';
import Rating from '../components/Rating';
import Dropdown from '../components/Dropdown';
import Slider from '../components/Slider';


function Single () {
  const logement = useLoaderData();

  const { title, location, pictures, description, rating, host = {}, tags = [], equipments =[] } = logement || {};
  const hostNameParts = (host.name || '').trim().split(/\s+/);

	return (
    <div className="single page">
		<Slider images={pictures} />
      <div className="info">
        <div>
          <h1>{title}</h1>
          <p>{location}</p>
          <Tag tags={tags} />
        </div>
        <div>
          <div className="column-right">
            <div className="host">
              <p>
                {hostNameParts.map((word, i) =>
                  i === 0 ? word : [<br key={i} />, word]
                )}
              </p>
              <img src={host.picture} alt={host.name} />
            </div>
              <Rating stars={rating} />
          </div>
        </div>
      </div>
	  <div className="columns">
	  	<Dropdown question="description" answer={description}/>
	  	<Dropdown question="équipements" answer={equipments}/>
	  </div>
    </div>
  );
}

export default Single;
