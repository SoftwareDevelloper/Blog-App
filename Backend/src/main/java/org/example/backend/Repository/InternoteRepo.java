package org.example.backend.Repository;

import org.example.backend.Model.Internote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface InternoteRepo extends JpaRepository<Internote, Long> {
    boolean existsByEmailadress(String emailadress);

    boolean existsByUserName(String userName);

    boolean existsByPassword(String password);

    Internote findByEmailadressAndPassword(String emailadress, String password);

    void deleteById(Long id);

}
